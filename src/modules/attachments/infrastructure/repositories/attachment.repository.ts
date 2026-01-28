import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/database/prisma.service';
import { IAttachmentRepository } from '../../domain/repositories/attachment.repository.interface';
import { AttachmentEntity } from '../../domain/entities/attachment.entity';

@Injectable()
export class AttachmentRepository implements IAttachmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<AttachmentEntity | null> {
    const attachment = await this.prisma.attachment.findUnique({
      where: { id },
    });

    return attachment ? AttachmentEntity.fromPrisma(attachment) : null;
  }

  async findByHash(hash: string): Promise<AttachmentEntity | null> {
    const attachment = await this.prisma.attachment.findUnique({
      where: { hash },
    });

    return attachment ? AttachmentEntity.fromPrisma(attachment) : null;
  }

  async findByUserId(userId: string): Promise<AttachmentEntity[]> {
    const attachments = await this.prisma.attachment.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    return attachments.map(AttachmentEntity.fromPrisma);
  }

  async create(
    data: Omit<AttachmentEntity, 'id' | 'createdAt'>,
  ): Promise<AttachmentEntity> {
    const attachment = await this.prisma.attachment.create({
      data: {
        key: data.key,
        url: data.url || undefined,
        mimeType: data.mimeType,
        sizeBytes: data.sizeBytes,
        hash: data.hash,
        userId: data.userId,
      },
    });

    return AttachmentEntity.fromPrisma(attachment);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.attachment.delete({
      where: { id },
    });
  }
}
