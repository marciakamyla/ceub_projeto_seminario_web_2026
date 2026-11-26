import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class FilterFunctionalityDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Filtro por termo de busca (nome ou descrição)' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Filtro por status (ativo ou inativo)' })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiPropertyOptional({ description: 'Filtro por módulo do sistema' })
  @IsOptional()
  @IsString()
  modulo?: string;
}
