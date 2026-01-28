import { AttachmentEntity } from '../entities/attachment.entity';

export interface IAttachmentRepository {
  findById(id: string): Promise<AttachmentEntity | null>;
  findByHash(hash: string): Promise<AttachmentEntity | null>;
  findByUserId(userId: string): Promise<AttachmentEntity[]>;
  create(data: Omit<AttachmentEntity, 'id' | 'createdAt'>): Promise<AttachmentEntity>;
  delete(id: string): Promise<void>;
}
