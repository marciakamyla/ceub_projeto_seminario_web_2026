/// <reference types="cypress" />

describe('CRUD Completo de Perfis de Acesso - Seminário Web 2026', () => {
  beforeEach(() => {
    cy.visit('/');
    // Navegar para o módulo de Perfis através da Navbar
    cy.get('[data-testid="nav-profiles"]').click();
    cy.contains('h1', 'Gestão de Perfis de Acesso').should('be.visible');
  });

  // 1. REQUISITO DE SEGURANÇA: AUSÊNCIA DE PERSISTÊNCIA EM STORAGE NO NAVEGADOR
  it('deve garantir que nenhum dado de perfil é persistido em localStorage, sessionStorage ou Cookies', () => {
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
    it(`deve renderizar a tela de Perfis sem overflow horizontal em ${name} (${width}x${height})`, () => {
      cy.viewport(width, height);
      cy.contains('h1', 'Gestão de Perfis de Acesso').should('be.visible');

      // Verificação estrita de ausência de rolagem horizontal
      cy.window().then((win) => {
        expect(win.document.documentElement.scrollWidth).to.be.lte(win.innerWidth);
      });

      // Validação do botão primário #bf0087
      cy.get('[data-testid="add-profile-btn"]').should('be.visible');
    });
  });

  // 3. READ — LISTAGEM E ESTADO INICIAL
  it('deve listar os perfis iniciais em memória com colunas corretas, permissões e status', () => {
    cy.get('table.custom-users-table').should('be.visible');
    cy.contains('td', 'Administrador').should('be.visible');
    cy.contains('td', 'Gestor').should('be.visible');
    cy.contains('td', 'Operador').should('be.visible');
    cy.contains('td', 'Leitor').should('be.visible');

    // Badges de status
    cy.get('[data-testid="profile-row-prof-admin"] [role="status"]').should('contain.text', 'Ativo');
    cy.get('[data-testid="profile-row-prof-leitor"] [role="status"]').should('contain.text', 'Inativo');

    // Contagem de permissões associadas
    cy.get('[data-testid="profile-row-prof-admin"]').should('contain.text', '6 permissões');
  });

  // 4. PESQUISA EM TEMPO REAL
  it('deve filtrar perfis por nome e descrição e exibir estado vazio quando não houver correspondência', () => {
    // Pesquisa por nome
    cy.get('input[type="search"]').type('Gestor');
    cy.contains('td', 'Gestor').should('be.visible');
    cy.contains('td', 'Administrador').should('not.exist');

    // Limpar pesquisa
    cy.get('input[type="search"]').clear();
    cy.contains('td', 'Administrador').should('be.visible');

    // Pesquisa por termo da descrição
    cy.get('input[type="search"]').type('irrestrito');
    cy.contains('td', 'Administrador').should('be.visible');
    cy.contains('td', 'Gestor').should('not.exist');

    // Pesquisa sem resultados -> Exibição do Empty State
    cy.get('input[type="search"]').clear().type('PerfilInexistenteXYZ');
    cy.get('[data-testid="empty-profiles-state"]').should('be.visible');
    cy.contains('Nenhum perfil encontrado').should('be.visible');
  });

  // 5. FILTROS POR STATUS
  it('deve filtrar perfis por status (Ativos, Inativos e Todos)', () => {
    // Filtro por Ativos
    cy.get('[data-testid="profile-filter-ativo"]').click();
    cy.get('[data-testid="profile-filter-ativo"]').should('have.attr', 'aria-pressed', 'true');
    cy.contains('td', 'Administrador').should('be.visible');
    cy.contains('td', 'Leitor').should('not.exist');

    // Filtro por Inativos
    cy.get('[data-testid="profile-filter-inativo"]').click();
    cy.get('[data-testid="profile-filter-inativo"]').should('have.attr', 'aria-pressed', 'true');
    cy.contains('td', 'Leitor').should('be.visible');
    cy.contains('td', 'Administrador').should('not.exist');

    // Retornar para Todos
    cy.get('[data-testid="profile-filter-todos"]').click();
    cy.contains('td', 'Administrador').should('be.visible');
    cy.contains('td', 'Leitor').should('be.visible');
  });

  // 6. CREATE — VALIDAÇÕES DE FORMULÁRIO (OBRIGATÓRIOS, DUPLICIDADE E SELEÇÃO DE PERMISSÕES)
  it('deve validar campos obrigatórios, tamanho mínimo e prevenção de nome duplicado', () => {
    cy.get('[data-testid="add-profile-btn"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#profile-form-modal-title', 'Cadastrar Novo Perfil').should('be.visible');

    // Submissão vazia -> Erros de validação
    cy.get('[data-testid="save-profile-btn"]').click();
    cy.get('input#profile-nome').should('have.attr', 'aria-invalid', 'true');
    cy.contains('[role="alert"]', 'O nome do perfil é obrigatório.').should('be.visible');
    cy.contains('[role="alert"]', 'A descrição do perfil é obrigatória.').should('be.visible');
    cy.contains('[role="alert"]', 'Selecione ao menos uma funcionalidade').should('be.visible');

    // Nome curto e descrição curta
    cy.get('input#profile-nome').type('AB');
    cy.get('input#profile-descricao').type('ABCD');
    cy.get('[data-testid="save-profile-btn"]').click();

    cy.contains('[role="alert"]', 'O nome do perfil deve conter no mínimo 3 caracteres.').should('be.visible');
    cy.contains('[role="alert"]', 'A descrição deve conter no mínimo 5 caracteres.').should('be.visible');

    // Tentativa de nome duplicado (já existe "Administrador")
    cy.get('input#profile-nome').clear().type('Administrador');
    cy.get('input#profile-descricao').clear().type('Descrição qualquer válida para o teste');
    cy.get('[data-testid="checkbox-func-func-users-read"]').check({ force: true });
    cy.get('[data-testid="save-profile-btn"]').click();

    cy.contains('[role="alert"]', 'Já existe um perfil cadastrado com este nome.').should('be.visible');

    // Cancelar e fechar modal
    cy.get('[data-testid="cancel-profile-btn"]').click();
    cy.get('[role="dialog"]').should('not.exist');
  });

  // 7. CREATE — CADASTRO COM SUCESSO E ASSOCIAÇÃO DE FUNCIONALIDADES
  it('deve cadastrar um novo perfil com funcionalidades associadas e atualizar a tabela imediatamente', () => {
    cy.get('[data-testid="add-profile-btn"]').click();

    cy.get('input#profile-nome').type('Auditor de Conformidade');
    cy.get('input#profile-descricao').type('Acesso para auditoria e relatórios de segurança');
    cy.get('select#profile-status').select('ativo');

    // Marcar funcionalidades específicas
    cy.get('[data-testid="checkbox-func-func-reports-read"]').check({ force: true });
    cy.get('[data-testid="checkbox-func-func-audit-read"]').check({ force: true });

    cy.get('[data-testid="save-profile-btn"]').click();

    // Modal fecha e notificação de sucesso
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="profile-notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'Perfil "Auditor de Conformidade" cadastrado com sucesso!');

    // Perfil listado na tabela
    cy.contains('td', 'Auditor de Conformidade').should('be.visible');
    cy.contains('td', 'Acesso para auditoria e relatórios de segurança').should('be.visible');
    cy.contains('td', '2 permissões').should('be.visible');
  });

  // 8. UPDATE — EDITAR PERFIL EXISTENTE
  it('deve carregar dados no formulário, permitir edição de permissões e atualizar a listagem', () => {
    // Editar perfil "Operador"
    cy.get('[data-testid="edit-profile-prof-operador"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#profile-form-modal-title', 'Editar Perfil de Acesso').should('be.visible');

    // Verificar dados carregados
    cy.get('input#profile-nome').should('have.value', 'Operador');
    cy.get('input#profile-descricao').should('contain.value', 'Acesso para operações diárias');

    // Alterar dados
    cy.get('input#profile-nome').clear().type('Operador Especializado');
    cy.get('input#profile-descricao').clear().type('Atendimento sênior e emissão de relatórios');
    cy.get('select#profile-status').select('inativo');

    // Adicionar funcionalidade extra
    cy.get('[data-testid="checkbox-func-func-profiles-read"]').check({ force: true });

    cy.get('[data-testid="save-profile-btn"]').click();

    // Modal fecha e mensagem de sucesso
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="profile-notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'atualizado com sucesso!');

    // Tabela reflete os dados editados imediatamente
    cy.contains('td', 'Operador Especializado').should('be.visible');
    cy.contains('td', 'Atendimento sênior e emissão de relatórios').should('be.visible');
    cy.get('[data-testid="profile-row-prof-operador"] [role="status"]').should('contain.text', 'Inativo');
  });

  // 9. DELETE — CANCELAR E CONFIRMAR EXCLUSÃO
  it('deve solicitar confirmação antes de excluir e remover perfil somente após confirmação', () => {
    // Clicar em excluir Gestor
    cy.get('[data-testid="delete-profile-prof-gestor"]').click();

    // Modal de confirmação
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#delete-profile-modal-title', 'Confirmar Exclusão de Perfil').should('be.visible');
    cy.contains('Gestor').should('be.visible');

    // Cancelar exclusão
    cy.get('[data-testid="cancel-delete-profile-btn"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.contains('td', 'Gestor').should('be.visible');

    // Reabrir e confirmar exclusão
    cy.get('[data-testid="delete-profile-prof-gestor"]').click();
    cy.get('[data-testid="confirm-delete-profile-btn"]').click();

    // Modal fecha e mensagem de sucesso
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="profile-notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'excluído com sucesso!');

    // Gestor não deve mais estar na listagem
    cy.contains('td', 'Gestor').should('not.exist');
  });

  // 10. ACESSIBILIDADE WCAG — MODAL COM ESCAPE
  it('deve fechar o modal com a tecla Escape', () => {
    cy.get('[data-testid="add-profile-btn"]').click();
    cy.get('[role="dialog"]').should('be.visible');

    cy.get('body').type('{esc}');
    cy.get('[role="dialog"]').should('not.exist');
  });

  // 11. CICLO DE VIDA EM MEMÓRIA — COMPROVAÇÃO DE PERDA DE DADOS NO RELOAD
  it('deve comprovar ciclo de vida estritamente em memória: novo perfil some ao recarregar a página', () => {
    // Cadastrar perfil temporário
    cy.get('[data-testid="add-profile-btn"]').click();
    cy.get('input#profile-nome').type('Perfil Efêmero Temporário');
    cy.get('input#profile-descricao').type('Perfil que só deve existir enquanto a página não for recarregada');
    cy.get('[data-testid="checkbox-func-func-users-read"]').check({ force: true });
    cy.get('[data-testid="save-profile-btn"]').click();

    cy.contains('td', 'Perfil Efêmero Temporário').should('be.visible');

    // Recarregar a página (F5)
    cy.reload();

    // Re-navegar para Perfis
    cy.get('[data-testid="nav-profiles"]').click();

    // Comprovação: o registro efêmero NÃO existe após o reload
    cy.contains('td', 'Perfil Efêmero Temporário').should('not.exist');

    // Registros iniciais da memória continuam íntegros
    cy.contains('td', 'Administrador').should('be.visible');
  });
});
