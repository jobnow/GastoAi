import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AttachmentsService } from '../../application/services/attachments.service';
import { PresignUploadDto } from '../../application/dto/presign-upload.dto';
import { CurrentUser } from '../../auth/infrastructure/decorators/current-user.decorator';

@ApiTags('Attachments')
@ApiBearerAuth()
@Controller('attachments')
export class AttachmentsController {
  constructor(private readonly attachmentsService: AttachmentsService) {}

  @Post('presign')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Gerar URL pré-assinada para upload' })
  async presign(@CurrentUser() user: any, @Body() dto: PresignUploadDto) {
    return this.attachmentsService.generatePresignedUrl(user.userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os anexos' })
  async findAll(@CurrentUser() user: any) {
    return this.attachmentsService.findAll(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter anexo por ID' })
  async findOne(@Param('id') id: string) {
    return this.attachmentsService.findOne(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deletar anexo' })
  async delete(@Param('id') id: string) {
    await this.attachmentsService.delete(id);
  }
}
