import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class FilterProfileDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Busca por nome ou descrição do perfil' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Filtro por status (ativo ou inativo)' })
  @IsOptional()
  @IsString()
  status?: string;
}
