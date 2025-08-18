import type { StringValue } from 'ms';

// import logger from '#config/logger.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { Response } from 'express';
import jwt, { Secret } from 'jsonwebtoken';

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

    const accessToken = this.generateAccessToken(user.id, user.roleID);
    const refreshToken = this.generateRefreshToken(
      user.id,
      user.roleID,
      incrementTokenVersion,
    );

    await prisma.user.update({
      data: { tokenVersion: tokenVersionStored },
      where: { id: user.id },
    });

    if (client === 'web') {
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
          email: user.email,
          firstName: user.firstName,
          id: user.id,
          lastName: user.lastName,
          roleId: user.roleID,
        },
      };
    }

    if (client === 'mobile') {
      return {
        accessToken: accessToken,
        refreshToken: refreshToken,
        user: {
          email: user.email,
          firstName: user.firstName,
          id: user.id,
          lastName: user.lastName,
          roleId: user.roleID,
        },
      };
    }
  }

  private generateAccessToken(userId: number, roleId: number): string {
    const secret = process.env.JWT_SECRET as Secret;
    const expiry = process.env.JWT_EXPIRY as StringValue;

    return jwt.sign({ roleId, userId }, secret, {
      expiresIn: expiry,
    });
  }

  private generateRefreshToken(
    userId: number,
    roleId: number,
    tVersion: number,
  ): string {
    const secret = process.env.REFRESH_TOKEN_SECRET as Secret;
    const expiry = process.env.REFRESH_TOKEN_EXPIRY as StringValue;

    return jwt.sign({ tVersion, userId }, secret, {
      expiresIn: expiry,
    });
  }
}
