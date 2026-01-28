import { Module } from '@nestjs/common';
import { AttachmentsController } from './interfaces/controllers/attachments.controller';
import { AttachmentsService } from './application/services/attachments.service';
import { AttachmentRepository } from './infrastructure/repositories/attachment.repository';
import { IAttachmentRepository } from './domain/repositories/attachment.repository.interface';

@Module({
  controllers: [AttachmentsController],
  providers: [
    AttachmentsService,
    {
      provide: IAttachmentRepository,
      useClass: AttachmentRepository,
    },
  ],
  exports: [AttachmentsService, IAttachmentRepository],
})
export class AttachmentsModule {}
