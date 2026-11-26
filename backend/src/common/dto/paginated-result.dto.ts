import { ApiProperty } from '@nestjs/swagger';

export class PaginatedResultDto<T> {
  @ApiProperty({ isArray: true, description: 'Lista de registros retornados' })
  data: T[];

  @ApiProperty({ description: 'Página atual retornada', example: 1 })
  page: number;

  @ApiProperty({ description: 'Limite de registros por página', example: 10 })
  limit: number;

  @ApiProperty({ description: 'Total de registros disponíveis no banco', example: 42 })
  total: number;

  @ApiProperty({ description: 'Total de páginas calculadas', example: 5 })
  totalPages: number;

  constructor(data: T[], total: number, page: number, limit: number) {
    this.data = data;
    this.total = total;
    this.page = Number(page);
    this.limit = Number(limit);
    this.totalPages = Math.ceil(total / this.limit) || 1;
  }
}
