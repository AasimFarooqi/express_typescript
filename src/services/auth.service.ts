import type { Secret } from 'jsonwebtoken';
import type { StringValue } from 'ms';

import { User } from '#@types/index.js';
import logger from '#config/logger.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { Response } from 'express';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export class AuthService {
  async login(email: string, password: string, res: Response, client: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new AppError(
        ErrorCode.INVALID_CREDENTIALS,
        true,
        'Invalid credentials',
        undefined,
        401,
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new AppError(
        ErrorCode.INVALID_CREDENTIALS,
        true,
        'Invalid credentials',
        undefined,
        401,
      );
    }

    let tokenVersion = user.tokenVersion;
    let incrementTokenVersion = 0;
    let tokenVersionStored;
    if (tokenVersion) {
      incrementTokenVersion = tokenVersion + 1;
      tokenVersionStored = incrementTokenVersion;
    } else {
      tokenVersion = 1;
      tokenVersionStored = tokenVersion;
    }

    const accessToken = this.generateAccessToken(
      user.id,
      user.roleId,
      user.companyId,
      user.terminalId,
    );
    const refreshToken = this.generateRefreshToken(
      user.id,
      user.roleId,
      incrementTokenVersion,
      user.companyId,
      user.terminalId,
    );

    await prisma.user.update({
      data: { tokenVersion: tokenVersionStored },
      where: { id: user.id },
    });

    if (client === 'web') {
      return this.loginWeb(res, accessToken, refreshToken, user);
    }

    if (client === 'mobile') {
      return {
        accessToken: accessToken,
        refreshToken: refreshToken,
        user: {
          companyId: user.companyId,
          email: user.email,
          firstName: user.firstName,
          id: user.id,
          lastName: user.lastName,
          roleId: user.roleId,
          terminalId: user.terminalId,
        },
      };
    }

    throw new AppError(
      ErrorCode.BAD_REQUEST,
      true,
      'Client type mismatch',
      undefined,
      400,
    );
  }

  loginWeb(
    res: Response,
    accessToken: string,
    refreshToken: string,
    user: User,
  ) {
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000, // 15 min in milliseconds
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });

    return {
      user: {
        companyId: user.companyId,
        email: user.email,
        firstName: user.firstName,
        id: user.id,
        lastName: user.lastName,
        roleId: user.roleId,
        terminalId: user.terminalId,
      },
    };
  }

  async logout(userId: number, client: string, res: Response) {
    if (!userId) {
      throw new AppError(
        ErrorCode.INVALID_INPUT,
        true,
        'User ID is required',
        undefined,
        400,
      );
    }

    try {
      const user = await prisma.user.findFirst({
        where: {
          id: userId,
        },
      });

      if (!user) {
        throw new AppError(
          ErrorCode.NOT_FOUND,
          true,
          'User not found',
          undefined,
          404,
        );
      }

      await prisma.user.update({
        data: { tokenVersion: user.tokenVersion + 1 },
        where: { id: userId },
      });

      if (client === 'web') {
        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');
      }
    } catch (error) {
      logger.error(
        {
          context: 'AuthService.logout',
          error,
          userId,
        },
        'Logout error',
      );

      if (error instanceof AppError) {
        throw error;
      }

      throw new AppError(
        ErrorCode.INTERNAL_SERVER_ERROR,
        true,
        'Failed to logout',
        undefined,
        500,
      );
    }
  }

  private generateAccessToken(
    userId: number,
    roleId: number,
    companyId: number,
    terminalId: null | number,
  ): string {
    const secret = process.env.JWT_SECRET as Secret;
    const expiry = process.env.JWT_EXPIRY as StringValue;

    return jwt.sign({ companyId, roleId, terminalId, userId }, secret, {
      expiresIn: expiry,
    });
  }

  private generateRefreshToken(
    userId: number,
    roleId: number,
    tVersion: number,
    companyId: number,
    terminalId: null | number,
  ): string {
    const secret = process.env.REFRESH_TOKEN_SECRET as Secret;
    const expiry = process.env.REFRESH_TOKEN_EXPIRY as StringValue;

    return jwt.sign(
      { companyId, roleId, terminalId, tVersion, userId },
      secret,
      {
        expiresIn: expiry,
      },
    );
  }
}
