import type { File, UploadedFile } from '#@types/index.js';

import logger from '#config/logger.js';
import {
  DeleteObjectCommand,
  DeleteObjectsCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { nanoid } from 'nanoid';

export class S3Service {
  private s3Client;

  constructor() {
    this.s3Client = new S3Client({
      credentials: {
        accessKeyId: process.env.HPDS_AWS_ACCESS_KEY_ID ?? '',
        secretAccessKey: process.env.HPDS_AWS_SECRET_ACCESS_KEY ?? '',
      },
      region: process.env.HPDS_AWS_DEFAULT_REGION ?? '',
    });
  }

  async deleteFile(key: string): Promise<string> {
    const checkFile = await this.isFileAvailable(key);

    if (checkFile === 'File exists') {
      await this.s3Client.send(
        new DeleteObjectCommand({
          Bucket: process.env.HPDS_AWS_BUCKET,
          Key: key,
        }),
      );

      return 'File deleted';
    }

    return 'File deletion failed';
  }

  async deleteManyFiles(keys: { key: string }[]) {
    const deleted = await this.s3Client.send(
      new DeleteObjectsCommand({
        Bucket: process.env.HPDS_AWS_BUCKET,
        Delete: {
          Objects: keys.map(({ key }) => ({ Key: key })),
          Quiet: false,
        },
      }),
    );

    if (deleted.Errors) {
      deleted.Errors.map((error) => {
        logger.warn(
          `${error.Key ?? ''} could not be deleted - ${error.Code ?? ''}`,
        );
      });
    }

    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    return `${deleted.Deleted?.length} files deleted.`;
  }

  async isFileAvailable(key: string): Promise<string> {
    await this.s3Client.send(
      new HeadObjectCommand({
        Bucket: process.env.HPDS_AWS_BUCKET,
        Key: key,
      }),
    );

    return 'File exists';
  }

  async upload(
    files: File | File[],
    folder: string,
  ): Promise<UploadedFile | UploadedFile[]> {
    if (Array.isArray(files)) {
      const paths = await Promise.all(
        files.map(async (file) => this.uploadFile(file, folder)),
      );
      return paths.map((path) => ({ path }));
    }

    const path = await this.uploadFile(files, folder);
    return {
      path,
    };
  }

  private generateFileKey(file: File, timestamp: number): string {
    const uniqueId = nanoid(10);
    return `${uniqueId}-${timestamp.toString()}.${file.extension}`;
  }

  private async uploadFile(file: File, folder: string): Promise<string> {
    const timestamp = Date.now();
    const fileKey = this.generateFileKey(file, timestamp);
    await this.s3Client.send(
      new PutObjectCommand({
        Body: file.content,
        Bucket: process.env.HPDS_AWS_BUCKET ?? '',
        ContentType: file.type,
        Key: `${folder}/${fileKey}`,
      }),
    );

    return `${folder}/${fileKey}`;
  }
}
