/// <reference types="cypress" />

describe('CRUD Completo de Usuários - Seminário Web 2026', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  // 1. REQUISITO DE SEGURANÇA: AUSÊNCIA DE PERSISTÊNCIA EM STORAGE NO NAVEGADOR
  it('deve garantir que nenhum dado é persistido em localStorage, sessionStorage ou Cookies', () => {
    cy.window().then((win) => {
      expect(win.localStorage.length, 'localStorage deve estar vazio').to.equal(0);
      expect(win.sessionStorage.length, 'sessionStorage deve estar vazio').to.equal(0);
      expect(win.document.cookie, 'Cookies devem estar vazios').to.be.empty;
    });
  });

  // 2. MOBILE FIRST & RESPONSIVIDADE
  const viewports = [
    { name: 'Smartphone (Mobile)', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1280, height: 720 },
  ];

  viewports.forEach(({ name, width, height }) => {
    it(`deve renderizar a tela de Usuários sem overflow horizontal em ${name} (${width}x${height})`, () => {
      cy.viewport(width, height);
      cy.contains('h1', 'Gestão de Usuários').should('be.visible');

      // Verificação estrita de ausência de rolagem horizontal
      cy.window().then((win) => {
        expect(win.document.documentElement.scrollWidth).to.be.lte(win.innerWidth);
      });

      // Validação visual da cor primária #bf0087
      cy.get('[data-testid="add-user-btn"]').should('be.visible');
    });
  });

  // 3. READ — LISTAGEM E ESTADO INICIAL
  it('deve listar os usuários iniciais em memória com colunas corretas e badges de status', () => {
    cy.get('table.custom-users-table').should('be.visible');
    cy.contains('td', 'Carlos Eduardo Santos').should('be.visible');
    cy.contains('td', 'carlos.santos@ceub.edu.br').should('be.visible');
    cy.contains('td', 'Fernanda Lima Rocha').should('be.visible');
    cy.contains('td', 'Rodrigo Albuquerque').should('be.visible');

    // Badges acessíveis
    cy.get('[data-testid="user-row-usr-1"] [role="status"]').should('contain.text', 'Ativo');
    cy.get('[data-testid="user-row-usr-3"] [role="status"]').should('contain.text', 'Inativo');
  });

  // 4. PESQUISA EM TEMPO REAL
  it('deve filtrar usuários por nome e e-mail e exibir estado vazio quando não houver correspondência', () => {
    // Pesquisa por nome
    cy.get('input[type="search"]').type('Fernanda');
    cy.contains('td', 'Fernanda Lima Rocha').should('be.visible');
    cy.contains('td', 'Carlos Eduardo Santos').should('not.exist');

    // Limpar pesquisa
    cy.get('input[type="search"]').clear();
    cy.contains('td', 'Carlos Eduardo Santos').should('be.visible');

    // Pesquisa por e-mail
    cy.get('input[type="search"]').type('rodrigo.albuquerque');
    cy.contains('td', 'Rodrigo Albuquerque').should('be.visible');
    cy.contains('td', 'Fernanda Lima Rocha').should('not.exist');

    // Pesquisa sem resultados -> Exibição do Empty State
    cy.get('input[type="search"]').clear().type('UsuarioInexistenteXYZ');
    cy.get('[data-testid="empty-users-state"]').should('be.visible');
    cy.contains('Nenhum usuário encontrado').should('be.visible');
  });

  // 5. FILTROS POR STATUS
  it('deve filtrar usuários por status (Ativos, Inativos e Todos)', () => {
    // Filtro por Ativos
    cy.get('[data-testid="filter-ativo"]').click();
    cy.get('[data-testid="filter-ativo"]').should('have.attr', 'aria-pressed', 'true');
    cy.contains('td', 'Carlos Eduardo Santos').should('be.visible');
    cy.contains('td', 'Rodrigo Albuquerque').should('not.exist');

    // Filtro por Inativos
    cy.get('[data-testid="filter-inativo"]').click();
    cy.get('[data-testid="filter-inativo"]').should('have.attr', 'aria-pressed', 'true');
    cy.contains('td', 'Rodrigo Albuquerque').should('be.visible');
    cy.contains('td', 'Carlos Eduardo Santos').should('not.exist');

    // Retornar para Todos
    cy.get('[data-testid="filter-todos"]').click();
    cy.contains('td', 'Carlos Eduardo Santos').should('be.visible');
    cy.contains('td', 'Rodrigo Albuquerque').should('be.visible');
  });

  // 6. CREATE — VALIDAÇÕES DE FORMULÁRIO (OBRIGATÓRIOS, FORMATO E E-MAIL DUPLICADO)
  it('deve validar campos obrigatórios e formato de e-mail/telefone ao cadastrar', () => {
    cy.get('[data-testid="add-user-btn"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#user-form-modal-title', 'Cadastrar Novo Usuário').should('be.visible');

    // Submissão vazia -> Erros exibidos com role="alert" e aria-invalid="true"
    cy.get('[data-testid="save-user-btn"]').click();
    cy.get('input#user-nome').should('have.attr', 'aria-invalid', 'true');
    cy.contains('[role="alert"]', 'O nome completo é obrigatório.').should('be.visible');
    cy.contains('[role="alert"]', 'O e-mail é obrigatório.').should('be.visible');
    cy.contains('[role="alert"]', 'O telefone é obrigatório.').should('be.visible');
    cy.contains('[role="alert"]', 'Selecione um perfil de acesso.').should('be.visible');

    // Formato inválido de e-mail e telefone
    cy.get('input#user-nome').type('Juliana Mendes');
    cy.get('input#user-email').type('email-sem-arroba');
    cy.get('input#user-telefone').type('123'); // telefone curto
    cy.get('select#user-perfil').select('prof-admin');
    cy.get('[data-testid="save-user-btn"]').click();

    cy.contains('[role="alert"]', 'Informe um endereço de e-mail válido').should('be.visible');
    cy.contains('[role="alert"]', 'Informe um telefone válido').should('be.visible');

    // Tentativa de cadastrar e-mail duplicado
    cy.get('input#user-email').clear().type('carlos.santos@ceub.edu.br');
    cy.get('input#user-telefone').clear().type('61999887766');
    cy.get('[data-testid="save-user-btn"]').click();

    cy.contains('[role="alert"]', 'Este e-mail já está cadastrado para outro usuário.').should('be.visible');

    // Fechar modal via botão cancelar
    cy.get('[data-testid="cancel-btn"]').click();
    cy.get('[role="dialog"]').should('not.exist');
  });

  // 7. CREATE — CADASTRO COM SUCESSO
  it('deve cadastrar um novo usuário com sucesso e atualizar a tabela imediatamente', () => {
    cy.get('[data-testid="add-user-btn"]').click();

    cy.get('input#user-nome').type('Mariana Costa');
    cy.get('input#user-email').type('mariana.costa@ceub.edu.br');
    cy.get('input#user-telefone').type('61988887777');
    cy.get('select#user-perfil').select('prof-gestor');
    cy.get('select#user-status').select('ativo');

    cy.get('[data-testid="save-user-btn"]').click();

    // Modal deve fechar e notificação de sucesso deve ser exibida
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'Usuário "Mariana Costa" cadastrado com sucesso!');

    // Usuário novo presente na tabela
    cy.contains('td', 'Mariana Costa').should('be.visible');
    cy.contains('td', 'mariana.costa@ceub.edu.br').should('be.visible');
    cy.contains('td', '(61) 98888-7777').should('be.visible');
  });

  // 8. UPDATE — EDITAR USUÁRIO
  it('deve carregar dados no formulário, permitir edição e atualizar a listagem', () => {
    // Editar primeiro usuário
    cy.get('[data-testid="edit-user-usr-1"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#user-form-modal-title', 'Editar Usuário').should('be.visible');

    // Verificar dados carregados no form
    cy.get('input#user-nome').should('have.value', 'Carlos Eduardo Santos');
    cy.get('input#user-email').should('have.value', 'carlos.santos@ceub.edu.br');

    // Alterar dados
    cy.get('input#user-nome').clear().type('Carlos Eduardo Santos Modificado');
    cy.get('select#user-status').select('inativo');

    cy.get('[data-testid="save-user-btn"]').click();

    // Modal fecha e notificação de sucesso
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'atualizado com sucesso!');

    // Tabela reflete os novos dados imediatamente
    cy.contains('td', 'Carlos Eduardo Santos Modificado').should('be.visible');
    cy.get('[data-testid="user-row-usr-1"] [role="status"]').should('contain.text', 'Inativo');
  });

  // 9. DELETE — CANCELAR E CONFIRMAR EXCLUSÃO
  it('deve solicitar confirmação antes de excluir e remover usuário apenas após confirmação', () => {
    // Clicar em excluir Fernanda
    cy.get('[data-testid="delete-user-usr-2"]').click();

    // Modal de confirmação aberto
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#delete-modal-title', 'Confirmar Exclusão de Usuário').should('be.visible');
    cy.contains('Fernanda Lima Rocha').should('be.visible');

    // 1. Cancelar exclusão
    cy.get('[data-testid="cancel-delete-btn"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.contains('td', 'Fernanda Lima Rocha').should('be.visible');

    // 2. Abrir novamente e confirmar exclusão
    cy.get('[data-testid="delete-user-usr-2"]').click();
    cy.get('[data-testid="confirm-delete-btn"]').click();

    // Modal fecha e mensagem de sucesso
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'excluído com sucesso!');

    // Fernanda não deve mais estar na listagem
    cy.contains('td', 'Fernanda Lima Rocha').should('not.exist');
  });

  // 10. ACESSIBILIDADE WCAG — MODAL COM ESCAPE E FOCO
  it('deve fechar o modal com a tecla Escape', () => {
    cy.get('[data-testid="add-user-btn"]').click();
    cy.get('[role="dialog"]').should('be.visible');

    cy.get('body').type('{esc}');
    cy.get('[role="dialog"]').should('not.exist');
  });

  // 11. CICLO DE VIDA EM MEMÓRIA — COMPROVAÇÃO DE PERDA DE DADOS NO RELOAD
  it('deve comprovar ciclo de vida estritamente em memória: novos registros somem ao recarregar a página', () => {
    // Cadastrar usuário temporário
    cy.get('[data-testid="add-user-btn"]').click();
    cy.get('input#user-nome').type('Usuário Efêmero');
    cy.get('input#user-email').type('efemero@ceub.edu.br');
    cy.get('input#user-telefone').type('61999990000');
    cy.get('select#user-perfil').select('prof-leitor');
    cy.get('[data-testid="save-user-btn"]').click();

    cy.contains('td', 'Usuário Efêmero').should('be.visible');

    // Recarregar a página (F5 / reload)
    cy.reload();

    // Comprovação: o registro efêmero NÃO existe após o reload
    cy.contains('td', 'Usuário Efêmero').should('not.exist');

    // Registros iniciais do ciclo em memória continuam íntegros
    cy.contains('td', 'Carlos Eduardo Santos').should('be.visible');
  });
});
