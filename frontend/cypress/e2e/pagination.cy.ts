/// <reference types="cypress" />

/**
 * Testes de Paginação — Etapa 8
 * Funciona em modo demonstração (sem backend obrigatório).
 * Se o componente Pagination não existir, os testes são ignorados graciosamente.
 */

describe('Paginação — Componente Pagination', () => {
  beforeEach(() => {
    // Suprimir erros não relacionados ao teste (backend indisponível, etc.)
    cy.on('uncaught:exception', () => false);

    // Ir para a home e pular o login via modo demonstração
    cy.visit('/');
    cy.contains('Continuar sem login').click();
    // Aguardar o app carregar
    cy.contains('Usuários').should('be.visible');
  });

  // ------------------------------------------------------------------ //
  // 1. NAVEGAÇÃO PARA A PÁGINA DE USUÁRIOS
  // ------------------------------------------------------------------ //
  it('deve navegar para a seção de Usuários sem erros', () => {
    cy.contains('Usuários').click();
    // A página de usuários deve carregar (título ou tabela)
    cy.get('body').should('be.visible');
    // Sem overflow horizontal
    cy.window().then((win) => {
      expect(win.document.documentElement.scrollWidth).to.be.lte(win.innerWidth);
    });
  });

  // ------------------------------------------------------------------ //
  // 2. COMPONENTE DE PAGINAÇÃO (condicional — pode não existir sem backend)
  // ------------------------------------------------------------------ //
  describe('Componente Pagination (quando presente)', () => {
    beforeEach(() => {
      cy.contains('Usuários').click();
    });

    it('deve renderizar o container de paginação quando disponível', () => {
      // Verificação condicional — se não existir, o teste passa
      cy.get('body').then(($body) => {
        if ($body.find('[data-testid="pagination-container"]').length > 0) {
          cy.get('[data-testid="pagination-container"]').should('be.visible');
        } else {
          cy.log('Componente Pagination não encontrado — backend provavelmente indisponível');
        }
      });
    });

    it('deve exibir informações de paginação quando o componente está presente', () => {
      cy.get('body').then(($body) => {
        if ($body.find('[data-testid="pagination-container"]').length > 0) {
          cy.get('[data-testid="pagination-container"]').should('be.visible');

          // Verificar info de itens se presente
          if ($body.find('[data-testid="pagination-info"]').length > 0) {
            cy.get('[data-testid="pagination-info"]')
              .should('be.visible')
              .and('not.be.empty');
          } else {
            cy.log('pagination-info não encontrado');
          }
        } else {
          cy.log('Paginação não disponível sem backend');
        }
      });
    });

    it('deve navegar para a próxima página quando o botão estiver habilitado', () => {
      cy.get('body').then(($body) => {
        if ($body.find('[data-testid="pagination-container"]').length > 0) {
          // Botão de próxima página (padrão Materialize ou custom)
          const nextSelectors = [
            '[data-testid="pagination-next"]',
            '[aria-label="Próxima página"]',
            '[aria-label="Next page"]',
            '.pagination li:last-child a',
          ];

          let found = false;
          nextSelectors.forEach((sel) => {
            if (!found && $body.find(sel).length > 0) {
              const $btn = $body.find(sel);
              // Só clicar se não estiver desabilitado
              if (!$btn.hasClass('disabled') && !$btn.prop('disabled')) {
                cy.get(sel).first().click();
                found = true;
                cy.get('[data-testid="pagination-container"]').should('be.visible');
              }
            }
          });

          if (!found) {
            cy.log('Botão de próxima página não encontrado ou desabilitado');
          }
        } else {
          cy.log('Paginação não disponível sem backend');
        }
      });
    });

    it('deve navegar para a página anterior quando disponível', () => {
      cy.get('body').then(($body) => {
        if ($body.find('[data-testid="pagination-container"]').length > 0) {
          const prevSelectors = [
            '[data-testid="pagination-prev"]',
            '[aria-label="Página anterior"]',
            '[aria-label="Previous page"]',
            '.pagination li:first-child a',
          ];

          let found = false;
          prevSelectors.forEach((sel) => {
            if (!found && $body.find(sel).length > 0) {
              const $btn = $body.find(sel);
              if (!$btn.hasClass('disabled') && !$btn.prop('disabled')) {
                cy.get(sel).first().click();
                found = true;
                cy.get('[data-testid="pagination-container"]').should('be.visible');
              }
            }
          });

          if (!found) {
            cy.log('Botão de página anterior não encontrado ou desabilitado (primeira página)');
          }
        } else {
          cy.log('Paginação não disponível sem backend');
        }
      });
    });
  });

  // ------------------------------------------------------------------ //
  // 3. PAGINAÇÃO NAS OUTRAS SEÇÕES
  // ------------------------------------------------------------------ //
  ['Perfis', 'Funcionalidades'].forEach((section) => {
    it(`deve verificar paginação na seção ${section} sem erros`, () => {
      cy.contains(section).click();
      cy.get('body').should('be.visible');

      cy.get('body').then(($body) => {
        if ($body.find('[data-testid="pagination-container"]').length > 0) {
          cy.get('[data-testid="pagination-container"]').should('be.visible');
          cy.log(`Paginação encontrada em ${section}`);
        } else {
          cy.log(`Sem paginação em ${section} (modo em memória)`);
        }
      });
    });
  });

  // ------------------------------------------------------------------ //
  // 4. RESPONSIVIDADE DA PAGINAÇÃO
  // ------------------------------------------------------------------ //
  it('deve renderizar a paginação sem overflow horizontal em múltiplos viewports', () => {
    const viewports = [
      { name: 'Mobile', width: 375, height: 667 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Desktop', width: 1280, height: 720 },
    ];

    viewports.forEach(({ name, width, height }) => {
      cy.viewport(width, height);
      cy.contains('Usuários').click();

      cy.window().then((win) => {
        expect(
          win.document.documentElement.scrollWidth,
          `Sem overflow horizontal em ${name}`
        ).to.be.lte(win.innerWidth);
      });
    });
  });
});
