import { Injectable, NotFoundException } from '@nestjs/common';
import { StorageService } from '@/infrastructure/storage/storage.service';
import { IAttachmentRepository } from '../../domain/repositories/attachment.repository.interface';
import { PresignUploadDto } from '../dto/presign-upload.dto';
import { AttachmentEntity } from '../../domain/entities/attachment.entity';

@Injectable()
export class AttachmentsService {
  constructor(
    private readonly attachmentRepository: IAttachmentRepository,
    private readonly storageService: StorageService,
  ) {}

  async generatePresignedUrl(userId: string, dto: PresignUploadDto) {
    const { url, key } = await this.storageService.generatePresignedUploadUrl(
      userId,
      dto.mimeType,
      dto.filename,
    );

    return { url, key };
  }

  async createFromUpload(
    userId: string,
    key: string,
    mimeType: string,
    sizeBytes: number,
    hash: string,
  ) {
    // Verificar se já existe pelo hash (dedupe)
    const existing = await this.attachmentRepository.findByHash(hash);
    if (existing) {
      return existing;
    }

    const downloadUrl = await this.storageService.generatePresignedDownloadUrl(key);

    return this.attachmentRepository.create({
      key,
      url: downloadUrl,
      mimeType,
      sizeBytes,
      hash,
      userId,
    });
  }

  async findAll(userId: string) {
    return this.attachmentRepository.findByUserId(userId);
  }

  async findOne(id: string) {
    const attachment = await this.attachmentRepository.findById(id);
    if (!attachment) {
      throw new NotFoundException('Attachment not found');
    }

    return attachment;
  }

  async delete(id: string) {
    const attachment = await this.attachmentRepository.findById(id);
    if (!attachment) {
      throw new NotFoundException('Attachment not found');
    }

    await this.storageService.deleteFile(attachment.key);
    await this.attachmentRepository.delete(id);
  }
}
