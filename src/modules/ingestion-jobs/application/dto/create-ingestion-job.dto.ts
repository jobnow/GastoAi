import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateIngestionJobDto {
  @ApiProperty()
  @IsString()
  attachmentId: string;
}
