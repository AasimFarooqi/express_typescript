import { Response } from "express";

export function errorResponse(res: Response, message: string, statusCode = 400, code?: string) {
        res.status(statusCode).json({
              code,
        message,
      success: false,
      ...(process.env.NODE_ENV === 'development' && { stack: new Error().stack })
    });
}

export function successResponse(res: Response, data: unknown = null, message = "Success") {
    res.status(200).json({
        data,
        message,
        success: true,
    });
}
