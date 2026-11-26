import { PaginationQueryDto } from './pagination-query.dto';
import { PaginatedResultDto } from './paginated-result.dto';

describe('Pagination DTOs', () => {
  it('deve instanciar PaginationQueryDto com valores padrão', () => {
    const query = new PaginationQueryDto();
    expect(query.page).toBe(1);
    expect(query.limit).toBe(10);
  });

  it('deve calcular totalPages corretamente no PaginatedResultDto', () => {
    const data = [{ id: '1' }, { id: '2' }];
    const result = new PaginatedResultDto(data, 25, 1, 10);

    expect(result.data).toHaveLength(2);
    expect(result.total).toBe(25);
    expect(result.page).toBe(1);
    expect(result.limit).toBe(10);
    expect(result.totalPages).toBe(3);
  });

  it('deve retornar totalPages = 1 quando total for zero', () => {
    const result = new PaginatedResultDto([], 0, 1, 10);
    expect(result.totalPages).toBe(1);
  });
});
