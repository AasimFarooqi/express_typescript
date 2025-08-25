/* eslint-disable @typescript-eslint/no-unused-vars */
import { File, UploadedFile } from '#@types/index.js';
import logger from '#config/logger.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import {
  DeleteObjectCommand,
  DeleteObjectsCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { nanoid } from 'nanoid';

export class S3Service {
  #s3Client;

  constructor() {
    this.#s3Client = new S3Client({
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
      },
      region: process.env.AWS_DEFAULT_REGION ?? '',
    });
  }

  async upload(
    files: File | File[],
    folder: string,
  ): Promise<UploadedFile | UploadedFile[]> {
    if (Array.isArray(files)) {
      const paths = await Promise.all(
        files.map(async (file) => this.#uploadFile(file, folder)),
      );
      return paths.map((path) => ({ path }));
    }

    const path = await this.#uploadFile(files, folder);
    return {
      path,
    };
  }

  #generateFileKey(file: File, timestamp: number): string {
    const uniqueId = nanoid(10);
    return `${uniqueId}-${timestamp.toString()}.${file.extension}`;
  }

  async #uploadFile(file: File, folder: string): Promise<string> {
    const timestamp = Date.now();
    const fileKey = this.#generateFileKey(file, timestamp);
    await this.#s3Client.send(
      new PutObjectCommand({
        Body: file.content,
        Bucket: process.env.AWS_BUCKET ?? '',
        ContentType: file.type,
        Key: `${folder}/${fileKey}`,
      }),
    );

    return `${folder}/${fileKey}`;
  }
}
