import { File } from '#@types/index.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { NextFunction, Request, Response } from 'express';

export const fileHandler = (req: Request, _: Response, next: NextFunction) => {
  const { files } = req;

  if (!Array.isArray(files) || files.length === 0) {
    next(
      new AppError(
        ErrorCode.BAD_REQUEST,
        true,
        'No files uploaded',
        undefined,
        400,
      ),
    );
    return;
  }

  const mappedFiles: File[] = files.map((file) => ({
    content: file.buffer,
    extension: file.originalname.split('.').pop() ?? '',
    name: file.originalname,
    size: file.size,
    type: file.mimetype,
  }));

  Object.assign(req.body, { files: mappedFiles });
  next();
};
