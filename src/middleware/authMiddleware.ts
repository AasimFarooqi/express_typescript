import type { StringValue } from 'ms';

import { JwtPayload, RefreshPayload } from '#@types/index.js';
import logger from '#config/logger.js';
import { UserService } from '#services/user.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { NextFunction, Request, Response } from 'express';
import jwt, { Secret } from 'jsonwebtoken';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user: JwtPayload;
    }
  }
}

export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userAgent = req.get('X-Client-Type')?.trim().toLowerCase() ?? '';

    if (userAgent === 'web') {
      await webAuth(req, res, next);
      console.log('this');
    } else if (userAgent === 'mobile') {
      mobileAuth(req, next);
      console.log('that');
    } else {
      throw new AppError(
        ErrorCode.BAD_REQUEST,
        true,
        'Client type mismatch',
        undefined,
        400,
      );
    }
  } catch (error) {
    next(error);
  }
};

const webAuth = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies.accessToken as string;
  console.log(token, 'Token found');
  if (!token) {
    logger.warn({
      context: 'AuthMiddleware.requireAuth',
      message: 'Access token not found/expired',
    });

    await refreshWebAuth(req, res, next);

    return;
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as Secret,
    ) as JwtPayload;

    req.user = {
      companyId: decoded.companyId,
      roleId: decoded.roleId,
      userId: decoded.userId,
    };

    next();
  } catch (error) {
    logger.warn({
      context: 'AuthMiddleware.requireAuth',
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Invalid token',
    });

    await refreshWebAuth(req, res, next);
  }
};

const refreshWebAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const refreshToken = req.cookies.refreshToken as string;

  if (!refreshToken) {
    throw new AppError(
      ErrorCode.TOKEN_EXPIRED,
      true,
      'No refresh token provided or expired',
      undefined,
      401,
    );
  }

  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET as Secret,
    ) as RefreshPayload;
    const isTokenVersionValid = await checkTokenVersion(
      decoded.userId,
      decoded.tVersion,
      decoded.companyId,
    );

    generateNewAccessAndRefresh(
      isTokenVersionValid,
      decoded.userId,
      decoded.roleId,
      decoded.tVersion,
      res,
      req,
      decoded.companyId,
    );
    const methodsWithBody = ['POST', 'PUT', 'DELETE', 'PATCH'];

    if (methodsWithBody.includes(req.method.toUpperCase())) {
      throw new AppError(
        ErrorCode.TOKEN_EXPIRED,
        true,
        'Refresh token refreshed',
        undefined,
        401,
      );
    } else {
      next();
    }
  } catch (error) {
    logger.warn({
      context: 'AuthMiddleware.requireAuth',
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Invalid refresh token',
    });

    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      ErrorCode.INVALID_TOKEN,
      true,
      'Unauthorized - Invalid token',
      undefined,
      401,
    );
  }
};

const mobileAuth = (req: Request, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    throw new AppError(
      ErrorCode.UNAUTHORIZED,
      true,
      'No token provided',
      undefined,
      401,
    );
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as Secret,
    ) as JwtPayload;

    req.user = {
      companyId: decoded.companyId,
      roleId: decoded.roleId,
      userId: decoded.userId,
    };

    next();
  } catch (error) {
    logger.warn({
      context: 'AuthMiddleware.requireAuth',
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Invalid token',
    });
    throw new AppError(
      ErrorCode.INVALID_TOKEN,
      true,
      'Unauthorized - Invalid token',
      undefined,
      401,
    );
  }
};

const checkTokenVersion = async (
  id: number,
  tVersion: number,
  companyID: number,
) => {
  try {
    let tokenValid: boolean | null = null;
    const userServiceInstance = new UserService();
    const returnedUser = await userServiceInstance.getUserById(id, companyID);

    if (returnedUser.tokenVersion !== tVersion) {
      tokenValid = false;
    } else {
      tokenValid = true;

      await userServiceInstance.updateUser(id, companyID, {
        tokenVersion: returnedUser.tokenVersion + 1,
      });
    }

    return tokenValid;
  } catch (error) {
    logger.error({
      context: 'AuthMiddleware.checkTokenVersion',
      error: error instanceof Error ? error.message : 'Unknown error',
      userId: id,
    });
    return false;
  }
};

const generateNewAccessAndRefresh = (
  tokenValid: boolean,
  userId: number,
  roleId: number,
  tVersion: number,
  res: Response,
  req: Request,
  companyId: number,
) => {
  if (tokenValid) {
    const accessToken = generateAccessToken(userId, roleId);
    const refreshToken = generateRefreshToken(userId, roleId, tVersion + 1);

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

    req.user = {
      companyId: companyId,
      roleId: roleId,
      userId: userId,
    };
  } else {
    throw new AppError(
      ErrorCode.INVALID_TOKEN,
      true,
      'Unauthorized - Invalid token',
      undefined,
      401,
    );
  }
};

const generateAccessToken = (userId: number, roleId: number): string => {
  const secret = process.env.JWT_SECRET as Secret;
  const expiry = process.env.JWT_EXPIRY as StringValue;

  return jwt.sign({ roleId, userId }, secret, {
    expiresIn: expiry,
  });
};

const generateRefreshToken = (
  userId: number,
  roleId: number,
  tVersion: number,
): string => {
  const secret = process.env.REFRESH_TOKEN_SECRET as Secret;
  const expiry = process.env.REFRESH_TOKEN_EXPIRY as StringValue;

  return jwt.sign({ roleId, tVersion, userId }, secret, {
    expiresIn: expiry,
  });
};

export const requireRole = (roles: number[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      if (!req.user.roleId || !roles.includes(req.user.roleId)) {
        logger.warn({
          context: 'AuthMiddleware.requireRole',
          message: 'Insufficient permissions',
          requiredRoles: roles,
          userId: req.user.userId,
          userRole: req.user.roleId,
        });
        throw new AppError(
          ErrorCode.FORBIDDEN,
          true,
          'Forbidden - Insufficient permissions',
          undefined,
          403,
        );
      }
      next();
    } catch (error) {
      next(error);
    }
  };
};
