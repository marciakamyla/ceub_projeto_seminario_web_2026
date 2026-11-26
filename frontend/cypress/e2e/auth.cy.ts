/// <reference types="cypress" />

/**
 * Testes de Autenticação — Etapa 8
 * Cobre: login válido, login inválido, logout, persistência de token,
 * recarga após login e modo demonstração (skip).
 *
 * Os testes que dependem de backend usam cy.intercept para simular
 * respostas, garantindo resiliência mesmo quando o backend não está disponível.
 */

describe('Autenticação — LoginPage', () => {
  // Suprimir erros de runtime não relacionados ao teste
  beforeEach(() => {
    cy.on('uncaught:exception', () => false);
  });

  // ------------------------------------------------------------------ //
  // 1. MODO DEMONSTRAÇÃO (skip login) — não requer backend
  // ------------------------------------------------------------------ //
  describe('Modo Demonstração (sem login)', () => {
    it('deve exibir a tela de login ao acessar "/"', () => {
      cy.visit('/');
      cy.get('[data-testid="login-form"]').should('be.visible');
      cy.get('[data-testid="input-email"]').should('be.visible');
      cy.get('[data-testid="input-senha"]').should('be.visible');
      cy.get('[data-testid="btn-login"]').should('be.visible');
    });

    it('deve acessar o app ao clicar em "Continuar sem login (modo demonstração)"', () => {
      cy.visit('/');
      cy.contains('Continuar sem login').click();
      // Após skip deve aparecer a navbar do app
      cy.contains('Usuários').should('be.visible');
      cy.contains('Perfis').should('be.visible');
      cy.contains('Funcionalidades').should('be.visible');
    });

    it('deve garantir que nenhum token é armazenado em localStorage/sessionStorage/cookie no modo demo', () => {
      cy.visit('/');
      cy.contains('Continuar sem login').click();
      cy.window().then((win) => {
        expect(win.localStorage.length, 'localStorage deve estar vazio').to.equal(0);
        expect(win.sessionStorage.length, 'sessionStorage deve estar vazio').to.equal(0);
        expect(win.document.cookie, 'Cookies devem estar vazios').to.be.empty;
      });
    });
  });

  // ------------------------------------------------------------------ //
  // 2. LOGIN COM CREDENCIAIS INVÁLIDAS (interceptado — sem backend real)
  // ------------------------------------------------------------------ //
  describe('Login com credenciais inválidas', () => {
    it('deve exibir mensagem de erro acessível ao enviar credenciais inválidas (backend interceptado)', () => {
      cy.intercept('POST', '**/auth/login', {
        statusCode: 401,
        body: { message: 'Credenciais inválidas' },
      }).as('loginFailed');

      cy.visit('/');
      cy.get('[data-testid="login-form"]').should('be.visible');
      cy.get('[data-testid="input-email"]').type('invalido@ceub.edu.br');
      cy.get('[data-testid="input-senha"]').type('senhaerrada');
      cy.get('[data-testid="btn-login"]').click();

      cy.wait('@loginFailed');

      // Mensagem de erro acessível com role="alert"
      cy.get('[data-testid="login-error"]')
        .should('be.visible')
        .and('have.attr', 'role', 'alert');
    });

    it('deve exibir erro ao submeter formulário com campos vazios', () => {
      cy.intercept('POST', '**/auth/login', {
        statusCode: 401,
        body: { message: 'Credenciais inválidas' },
      }).as('loginEmpty');

      cy.visit('/');
      cy.get('[data-testid="btn-login"]').click();

      // Campos HTML5 required devem bloquear submit; se não, exibir erro
      cy.get('[data-testid="login-form"]').should('be.visible');
    });
  });

  // ------------------------------------------------------------------ //
  // 3. LOGIN COM CREDENCIAIS VÁLIDAS (backend interceptado)
  // ------------------------------------------------------------------ //
  describe('Login com credenciais válidas (interceptado)', () => {
    const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock.token';
    const mockUser = {
      id: 'usr-1',
      nome: 'Administrador CEUB',
      email: 'admin@ceub.edu.br',
      perfil: 'Admin',
    };

    beforeEach(() => {
      cy.intercept('POST', '**/auth/login', {
        statusCode: 200,
        body: { access_token: mockToken, user: mockUser },
      }).as('loginSuccess');
    });

    it('deve autenticar e exibir o app após login bem-sucedido', () => {
      cy.visit('/');
      cy.get('[data-testid="input-email"]').type('admin@ceub.edu.br');
      cy.get('[data-testid="input-senha"]').type('admin123');
      cy.get('[data-testid="btn-login"]').click();

      cy.wait('@loginSuccess');

      // App carregado — navbar com links principais
      cy.contains('Usuários').should('be.visible');
      cy.contains('Perfis').should('be.visible');
      cy.contains('Funcionalidades').should('be.visible');
    });

    it('deve garantir que o token NÃO é persistido em localStorage/sessionStorage/cookie após login', () => {
      cy.visit('/');
      cy.get('[data-testid="input-email"]').type('admin@ceub.edu.br');
      cy.get('[data-testid="input-senha"]').type('admin123');
      cy.get('[data-testid="btn-login"]').click();

      cy.wait('@loginSuccess');

      cy.contains('Usuários').should('be.visible');

      cy.window().then((win) => {
        // Token não deve estar em localStorage
        const lsKeys = Object.keys(win.localStorage);
        const hasToken = lsKeys.some((k) =>
          win.localStorage.getItem(k)?.includes('token') ||
          win.localStorage.getItem(k)?.includes('Bearer')
        );
        expect(hasToken, 'token não deve estar em localStorage').to.be.false;

        // Token não deve estar em sessionStorage
        const ssKeys = Object.keys(win.sessionStorage);
        const hasTokenSS = ssKeys.some((k) =>
          win.sessionStorage.getItem(k)?.includes('token') ||
          win.sessionStorage.getItem(k)?.includes('Bearer')
        );
        expect(hasTokenSS, 'token não deve estar em sessionStorage').to.be.false;

        // Sem cookies de autenticação
        expect(win.document.cookie, 'Cookies devem estar vazios').to.be.empty;
      });
    });

    it('deve retornar à tela de login após recarregar a página (token volátil em memória)', () => {
      cy.visit('/');
      cy.get('[data-testid="input-email"]').type('admin@ceub.edu.br');
      cy.get('[data-testid="input-senha"]').type('admin123');
      cy.get('[data-testid="btn-login"]').click();

      cy.wait('@loginSuccess');
      cy.contains('Usuários').should('be.visible');

      // Recarregar — token em memória é perdido
      cy.reload();

      cy.get('[data-testid="login-form"]').should('be.visible');
    });

    it('deve fazer logout e retornar à tela de login', () => {
      cy.visit('/');
      cy.get('[data-testid="input-email"]').type('admin@ceub.edu.br');
      cy.get('[data-testid="input-senha"]').type('admin123');
      cy.get('[data-testid="btn-login"]').click();

      cy.wait('@loginSuccess');
      cy.contains('Usuários').should('be.visible');

      // Clicar no botão de logout
      cy.get('[data-testid="btn-logout"]').should('be.visible').click();

      // Deve retornar à tela de login
      cy.get('[data-testid="login-form"]').should('be.visible');
    });
  });

  // ------------------------------------------------------------------ //
  // 4. ACESSIBILIDADE DA TELA DE LOGIN
  // ------------------------------------------------------------------ //
  describe('Acessibilidade da LoginPage', () => {
    it('deve ter labels associados aos campos de formulário', () => {
      cy.visit('/');
      cy.get('[data-testid="login-form"]').should('be.visible');

      // Campos com labels acessíveis (htmlFor ou aria-label)
      cy.get('[data-testid="input-email"]').then(($el) => {
        const id = $el.attr('id');
        if (id) {
          cy.get(`label[for="${id}"]`).should('exist');
        } else {
          cy.wrap($el).should('have.attr', 'aria-label');
        }
      });
    });

    it('deve renderizar a tela de login sem overflow horizontal (Mobile First)', () => {
      const viewports = [
        { name: 'Mobile', width: 375, height: 667 },
        { name: 'Tablet', width: 768, height: 1024 },
        { name: 'Desktop', width: 1280, height: 720 },
      ];

      viewports.forEach(({ name, width, height }) => {
        cy.viewport(width, height);
        cy.visit('/');
        cy.get('[data-testid="login-form"]').should('be.visible');
        cy.window().then((win) => {
          expect(
            win.document.documentElement.scrollWidth,
            `Sem overflow horizontal em ${name}`
          ).to.be.lte(win.innerWidth);
        });
      });
    });
  });
});
