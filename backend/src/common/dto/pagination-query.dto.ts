import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class PaginationQueryDto {
  @ApiPropertyOptional({
    description: 'Número da página (iniciando em 1)',
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'O parâmetro page deve ser um número inteiro.' })
  @Min(1, { message: 'O número da página deve ser maior ou igual a 1.' })
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Quantidade de registros por página (máximo 50)',
    default: 10,
    minimum: 1,
    maximum: 50,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'O parâmetro limit deve ser um número inteiro.' })
  @Min(1, { message: 'O limite mínimo por página é 1.' })
  @Max(50, { message: 'O limite máximo por página é 50.' })
  limit?: number = 10;
}
