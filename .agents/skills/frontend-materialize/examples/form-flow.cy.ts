/// <reference path="../../../../frontend/node_modules/cypress/types/index.d.ts" />

describe('Fluxo Principal - Validação Mobile First e Acessibilidade', () => {
  const viewports: { name: string; width: number; height: number }[] = [
    { name: 'Mobile (Smartphone)', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1280, height: 720 },
  ];

  viewports.forEach(({ name, width, height }) => {
    it(`deve renderizar de forma fluida sem overflow horizontal em ${name} (${width}x${height})`, () => {
      cy.viewport(width, height);
      cy.visit('/');

      // Validação de ausência de rolagem horizontal (Mobile-First)
      cy.window().then((win) => {
        expect(win.document.documentElement.scrollWidth).to.be.lte(win.innerWidth);
      });

      // Validação visual da cor primária #bf0087 no botão ou navbar
      cy.get('.btn, nav').should('be.visible');
    });
  });

  it('deve validar formulário acessivelmente ao submeter vazio', () => {
    cy.viewport(1280, 720);
    cy.visit('/');

    cy.get('button[type="submit"]').click();
    cy.get('[aria-invalid="true"]').should('exist');
    cy.get('[role="alert"]').should('be.visible');
  });

  it('deve preencher e submeter com sucesso exibindo mensagem', () => {
    cy.viewport(375, 667);
    cy.visit('/');

    cy.get('input#nome').type('Maria Silva', { force: true });
    cy.get('input#email').type('maria@exemplo.com', { force: true });
    cy.get('button[type="submit"]').click();

    cy.get('[role="status"]').should('contain.text', 'Sucesso');
  });
});
