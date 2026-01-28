import * as crypto from 'crypto';

export class AttachmentEntity {
  constructor(
    public readonly id: string,
    public readonly key: string,
    public readonly url: string | null,
    public readonly mimeType: string,
    public readonly sizeBytes: number,
    public readonly hash: string,
    public readonly userId: string,
    public readonly createdAt: Date,
  ) {}

  static fromPrisma(data: any): AttachmentEntity {
    return new AttachmentEntity(
      data.id,
      data.key,
      data.url,
      data.mimeType,
      data.sizeBytes,
      data.hash,
      data.userId,
      data.createdAt,
    );
  }

  static calculateHash(buffer: Buffer): string {
    return crypto.createHash('sha256').update(buffer).digest('hex');
  }
}
