import type { File } from '#@types/index.js';

import { BaseController } from '#controllers/base.controller.js';
import { S3Service } from '#services/s3.service.js';
import { NextFunction, Request, Response } from 'express';

export class S3Controller extends BaseController {
  constructor(private s3Service: S3Service) {
    super();
  }

  check = async (req: Request, res: Response, next: NextFunction) => {
    await this.handleRequest(req, res, next, async () => {
      const key = req.query.key as string;
      return await this.s3Service.isFileAvailable(key);
    });
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    await this.handleRequest(req, res, next, async () => {
      const key = req.query.key as string;
      return await this.s3Service.deleteFile(key);
    });
  };

  upload = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      const { files, folder } = req.body as { files: File[]; folder: string };
      const filesPaths = await this.s3Service.upload(files, folder);

      return filesPaths;
    });
  };
}
