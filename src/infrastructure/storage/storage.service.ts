import { Injectable, Inject } from '@nestjs/common';
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { APP_CONFIG } from '../config/config.module';
import { Logger } from '../logger/logger.service';
import { randomUUID } from 'crypto';

@Injectable()
export class StorageService {
  private s3Client: S3Client;
  private bucket: string;
  private expiresIn: number;

  constructor(
    @Inject('APP_CONFIG') private readonly config: any,
    private readonly logger: Logger,
  ) {
    this.bucket = config.STORAGE_BUCKET;
    this.expiresIn = parseInt(config.STORAGE_PRESIGNED_URL_EXPIRES_IN, 10);

    this.s3Client = new S3Client({
      endpoint: config.STORAGE_ENDPOINT,
      region: config.STORAGE_REGION,
      credentials: {
        accessKeyId: config.STORAGE_ACCESS_KEY_ID,
        secretAccessKey: config.STORAGE_SECRET_ACCESS_KEY,
      },
      forcePathStyle: config.STORAGE_PROVIDER === 'r2',
    });
  }

  async generatePresignedUploadUrl(
    userId: string,
    mimeType: string,
    filename?: string,
  ): Promise<{ url: string; key: string }> {
    const key = `attachments/${userId}/${randomUUID()}/${filename || 'file'}`;

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: mimeType,
    });

    const url = await getSignedUrl(this.s3Client, command, {
      expiresIn: this.expiresIn,
    });

    this.logger.debug(`Generated presigned URL for key: ${key}`, 'StorageService');

    return { url, key };
  }

  async generatePresignedDownloadUrl(key: string): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    return getSignedUrl(this.s3Client, command, {
      expiresIn: this.expiresIn,
    });
  }

  async deleteFile(key: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    await this.s3Client.send(command);
    this.logger.debug(`Deleted file: ${key}`, 'StorageService');
  }
}
