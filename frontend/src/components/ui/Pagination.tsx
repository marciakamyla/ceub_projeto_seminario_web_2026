import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  entityName?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  entityName = 'registros',
}) => {
  if (totalPages <= 1 && totalItems === 0) {
    return null;
  }

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  // Gera a lista de páginas
  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div
      className="custom-pagination-wrapper"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        backgroundColor: '#fafafa',
        borderTop: '1px solid #e0e0e0',
        borderRadius: '0 0 8px 8px',
        gap: '8px',
      }}
      data-testid="pagination-container"
    >
      <div
        className="pagination-info"
        style={{ fontSize: '0.875rem', color: '#555' }}
        data-testid="pagination-info"
        aria-live="polite"
      >
        Mostrando <strong>{startItem}</strong> a <strong>{endItem}</strong> de{' '}
        <strong>{totalItems}</strong> {entityName} (Página {currentPage} de {totalPages || 1})
      </div>

      <nav role="navigation" aria-label="Navegação de paginação">
        <ul className="pagination" style={{ margin: 0, display: 'flex', alignItems: 'center' }}>
          {/* Botão Anterior */}
          <li
            className={currentPage === 1 ? 'disabled' : 'waves-effect'}
            style={{ pointerEvents: currentPage === 1 ? 'none' : 'auto' }}
          >
            <button
              type="button"
              className="btn-flat"
              style={{
                padding: '0 10px',
                height: '32px',
                lineHeight: '32px',
                color: currentPage === 1 ? '#9e9e9e' : '#43054E',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                fontWeight: 600,
              }}
              disabled={currentPage === 1}
              onClick={() => onPageChange(currentPage - 1)}
              aria-label="Ir para página anterior"
              data-testid="pagination-prev"
            >
              &laquo; Anterior
            </button>
          </li>

          {/* Números das Páginas */}
          {pages.map((p) => {
            const isActive = p === currentPage;
            return (
              <li
                key={p}
                className={isActive ? 'active' : 'waves-effect'}
                style={{
                  backgroundColor: isActive ? '#43054E' : 'transparent',
                  borderRadius: '4px',
                  margin: '0 2px',
                }}
              >
                <button
                  type="button"
                  className="btn-flat"
                  style={{
                    padding: '0 12px',
                    height: '32px',
                    lineHeight: '32px',
                    color: isActive ? '#ffffff' : '#43054E',
                    fontWeight: isActive ? 700 : 500,
                  }}
                  onClick={() => onPageChange(p)}
                  aria-label={`Ir para a página ${p}`}
                  aria-current={isActive ? 'page' : undefined}
                  data-testid={`pagination-page-${p}`}
                >
                  {p}
                </button>
              </li>
            );
          })}

          {/* Botão Próximo */}
          <li
            className={currentPage >= totalPages ? 'disabled' : 'waves-effect'}
            style={{ pointerEvents: currentPage >= totalPages ? 'none' : 'auto' }}
          >
            <button
              type="button"
              className="btn-flat"
              style={{
                padding: '0 10px',
                height: '32px',
                lineHeight: '32px',
                color: currentPage >= totalPages ? '#9e9e9e' : '#43054E',
                cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer',
                fontWeight: 600,
              }}
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              aria-label="Ir para próxima página"
              data-testid="pagination-next"
            >
              Próximo &raquo;
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};
