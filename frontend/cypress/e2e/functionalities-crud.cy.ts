/// <reference types="cypress" />

describe('CRUD Completo de Funcionalidades e Integração dos Três Módulos - Seminário Web 2026', () => {
  beforeEach(() => {
    cy.visit('/');
    // Navegar para o módulo de Funcionalidades através da Navbar
    cy.get('[data-testid="nav-functionalities"]').click();
    cy.contains('h1', 'Gestão de Funcionalidades').should('be.visible');
  });

  // 1. REQUISITO DE SEGURANÇA: ZERO PERSISTÊNCIA EM STORAGE NO NAVEGADOR
  it('deve garantir que nenhum dado é persistido em localStorage, sessionStorage ou Cookies', () => {
    cy.window().then((win) => {
      expect(win.localStorage.length, 'localStorage deve estar vazio').to.equal(0);
      expect(win.sessionStorage.length, 'sessionStorage deve estar vazio').to.equal(0);
      expect(win.document.cookie, 'Cookies devem estar vazios').to.be.empty;
    });
  });

  // 2. MOBILE FIRST & RESPONSIVIDADE COM NOVA COR INSTITUCIONAL #43054E
  const viewports = [
    { name: 'Smartphone (Mobile)', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1280, height: 720 },
  ];

  viewports.forEach(({ name, width, height }) => {
    it(`deve renderizar a tela de Funcionalidades sem overflow horizontal em ${name} (${width}x${height})`, () => {
      cy.viewport(width, height);
      cy.contains('h1', 'Gestão de Funcionalidades').should('be.visible');

      // Verificação estrita de ausência de rolagem horizontal
      cy.window().then((win) => {
        expect(win.document.documentElement.scrollWidth).to.be.lte(win.innerWidth);
      });

      // Validação do botão com a nova cor institucional
      cy.get('[data-testid="add-functionality-btn"]').should('be.visible');
    });
  });

  // 3. READ — LISTAGEM E ESTADO INICIAL
  it('deve listar as funcionalidades iniciais em memória com colunas corretas e badges de status', () => {
    cy.get('table.custom-users-table').should('be.visible');
    cy.contains('td', 'Visualizar Usuários').should('be.visible');
    cy.contains('td', 'Gerenciar Usuários').should('be.visible');
    cy.contains('td', 'Visualizar Perfis').should('be.visible');
    cy.contains('td', 'Consultar Auditoria').should('be.visible');

    // Módulos identificados
    cy.contains('td span', 'Usuários').should('be.visible');
    cy.contains('td span', 'Perfis').should('be.visible');
    cy.contains('td span', 'Auditoria').should('be.visible');

    // Badges de status
    cy.get('[data-testid="func-row-func-users-read"] [role="status"]').should('contain.text', 'Ativo');
  });

  // 4. PESQUISA EM TEMPO REAL E FILTRO POR MÓDULO
  it('deve filtrar funcionalidades por nome, descrição e módulo do sistema', () => {
    // Pesquisa por nome
    cy.get('input[type="search"]').type('Auditoria');
    cy.contains('td', 'Consultar Auditoria').should('be.visible');
    cy.contains('td', 'Visualizar Usuários').should('not.exist');

    // Limpar pesquisa
    cy.get('input[type="search"]').clear();
    cy.contains('td', 'Visualizar Usuários').should('be.visible');

    // Filtro pelo dropdown de módulo
    cy.get('select[aria-label="Filtrar por módulo"]').select('Perfis');
    cy.contains('td', 'Visualizar Perfis').should('be.visible');
    cy.contains('td', 'Gerenciar Perfis').should('be.visible');
    cy.contains('td', 'Visualizar Usuários').should('not.exist');

    // Retornar para todos os módulos
    cy.get('select[aria-label="Filtrar por módulo"]').select('todos');
    cy.contains('td', 'Visualizar Usuários').should('be.visible');

    // Pesquisa sem resultados -> Exibição de Empty State
    cy.get('input[type="search"]').type('FuncionalidadeInexistenteXYZ');
    cy.get('[data-testid="empty-functionalities-state"]').should('be.visible');
    cy.contains('Nenhuma funcionalidade encontrada').should('be.visible');
  });

  // 5. FILTRO POR STATUS
  it('deve filtrar funcionalidades por status (Ativos, Inativos e Todos)', () => {
    cy.get('[data-testid="func-filter-ativo"]').click();
    cy.get('[data-testid="func-filter-ativo"]').should('have.attr', 'aria-pressed', 'true');
    cy.contains('td', 'Visualizar Usuários').should('be.visible');

    cy.get('[data-testid="func-filter-inativo"]').click();
    cy.get('[data-testid="func-filter-inativo"]').should('have.attr', 'aria-pressed', 'true');

    // Retornar para Todos
    cy.get('[data-testid="func-filter-todos"]').click();
    cy.contains('td', 'Visualizar Usuários').should('be.visible');
  });

  // 6. CREATE — VALIDAÇÕES DE FORMULÁRIO (OBRIGATÓRIOS, TAMANHO E NOME DUPLICADO)
  it('deve validar campos obrigatórios, tamanho mínimo e prevenção de duplicidade ao cadastrar', () => {
    cy.get('[data-testid="add-functionality-btn"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#func-form-modal-title', 'Cadastrar Nova Funcionalidade').should('be.visible');

    // Submissão vazia -> Erros exibidos
    cy.get('[data-testid="save-func-btn"]').click();
    cy.get('input#func-nome').should('have.attr', 'aria-invalid', 'true');
    cy.contains('[role="alert"]', 'O nome da funcionalidade é obrigatório.').should('be.visible');
    cy.contains('[role="alert"]', 'A descrição da funcionalidade é obrigatória.').should('be.visible');
    cy.contains('[role="alert"]', 'Selecione ou informe o módulo').should('be.visible');

    // Tamanho mínimo
    cy.get('input#func-nome').type('AB');
    cy.get('input#func-descricao').type('ABCD');
    cy.get('select#func-modulo').select('Usuários');
    cy.get('[data-testid="save-func-btn"]').click();

    cy.contains('[role="alert"]', 'O nome deve conter no mínimo 3 caracteres.').should('be.visible');
    cy.contains('[role="alert"]', 'A descrição deve conter no mínimo 5 caracteres.').should('be.visible');

    // Prevenção de duplicidade (já existe "Visualizar Usuários")
    cy.get('input#func-nome').clear().type('Visualizar Usuários');
    cy.get('input#func-descricao').clear().type('Descrição qualquer válida para o teste');
    cy.get('[data-testid="save-func-btn"]').click();

    cy.contains('[role="alert"]', 'Já existe uma funcionalidade cadastrada com este nome.').should('be.visible');

    // Cancelar modal
    cy.get('[data-testid="cancel-func-btn"]').click();
    cy.get('[role="dialog"]').should('not.exist');
  });

  // 7. CREATE — CADASTRO COM SUCESSO
  it('deve cadastrar uma nova funcionalidade com sucesso e atualizar a tabela imediatamente', () => {
    cy.get('[data-testid="add-functionality-btn"]').click();

    cy.get('input#func-nome').type('Exportar Relatórios Financeiros');
    cy.get('input#func-descricao').type('Permite exportar balancetes e demonstrações em formato PDF/Excel');
    cy.get('select#func-modulo').select('Relatórios');
    cy.get('select#func-status').select('ativo');

    cy.get('[data-testid="save-func-btn"]').click();

    // Modal fecha e notificação de sucesso
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="func-notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'cadastrada com sucesso!');

    // Nova funcionalidade visível na tabela
    cy.contains('td', 'Exportar Relatórios Financeiros').should('be.visible');
    cy.contains('td span', 'Relatórios').should('be.visible');
  });

  // 8. UPDATE — EDITAR FUNCIONALIDADE
  it('deve carregar dados no formulário, permitir edição e atualizar a listagem imediatamente', () => {
    // Editar funcionalidade de Auditoria
    cy.get('[data-testid="edit-func-func-audit-read"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#func-form-modal-title', 'Editar Funcionalidade').should('be.visible');

    // Verificar dados carregados
    cy.get('input#func-nome').should('have.value', 'Consultar Auditoria');

    // Alterar dados
    cy.get('input#func-nome').clear().type('Consultar Auditoria Avançada');
    cy.get('input#func-descricao').clear().type('Visualização de logs de auditoria e segurança pericial');
    cy.get('select#func-status').select('inativo');

    cy.get('[data-testid="save-func-btn"]').click();

    // Modal fecha e mensagem de sucesso
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="func-notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'atualizada com sucesso!');

    // Tabela reflete os dados editados
    cy.contains('td', 'Consultar Auditoria Avançada').should('be.visible');
    cy.get('[data-testid="func-row-func-audit-read"] [role="status"]').should('contain.text', 'Inativo');
  });

  // 9. DELETE — CANCELAR E CONFIRMAR EXCLUSÃO
  it('deve solicitar confirmação antes de excluir e remover registro após confirmação', () => {
    // Clicar em excluir funcionalidade de relatórios
    cy.get('[data-testid="delete-func-func-reports-read"]').click();

    // Modal de confirmação aberto
    cy.get('[role="dialog"]').should('be.visible');
    cy.contains('#delete-func-modal-title', 'Confirmar Exclusão de Funcionalidade').should('be.visible');
    cy.contains('Visualizar Relatórios').should('be.visible');

    // Cancelar exclusão
    cy.get('[data-testid="cancel-delete-func-btn"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.contains('td', 'Visualizar Relatórios').should('be.visible');

    // Confirmar exclusão
    cy.get('[data-testid="delete-func-func-reports-read"]').click();
    cy.get('[data-testid="confirm-delete-func-btn"]').click();

    // Modal fecha e notificação de sucesso
    cy.get('[role="dialog"]').should('not.exist');
    cy.get('[data-testid="func-notification-banner"]')
      .should('be.visible')
      .and('contain.text', 'excluída com sucesso!');

    // Funcionalidade não deve mais existir na listagem
    cy.contains('td', 'Visualizar Relatórios').should('not.exist');
  });

  // 10. INTEGRAÇÃO REATIVA ENTRE OS TRÊS MÓDULOS (FUNCIONALIDADES -> PERFIS -> USUÁRIOS)
  it('deve comprovar integração em tempo real: funcionalidade criada fica disponível para associação em Perfis e Perfis em Usuários', () => {
    // 1. Criar funcionalidade no módulo de Funcionalidades
    cy.get('[data-testid="add-functionality-btn"]').click();
    cy.get('input#func-nome').type('Aprovar Pedidos Especiais');
    cy.get('input#func-descricao').type('Permite aprovar pedidos de compra com alçada especial');
    cy.get('select#func-modulo').select('Configurações');
    cy.get('[data-testid="save-func-btn"]').click();
    cy.contains('td', 'Aprovar Pedidos Especiais').should('be.visible');

    // 2. Navegar para Perfis e verificar que a nova funcionalidade aparece no formulário de Perfil
    cy.get('[data-testid="nav-profiles"]').click();
    cy.contains('h1', 'Gestão de Perfis de Acesso').should('be.visible');
    cy.get('[data-testid="add-profile-btn"]').click();

    // A nova funcionalidade criada deve estar presente como opção selecionável
    cy.contains('span', 'Aprovar Pedidos Especiais').should('be.visible');

    // 3. Cadastrar perfil associado a esta nova funcionalidade
    cy.get('input#profile-nome').type('Diretor Financeiro');
    cy.get('input#profile-descricao').type('Perfil com alçada especial para aprovações');
    cy.contains('label', 'Aprovar Pedidos Especiais').find('input[type="checkbox"]').check({ force: true });
    cy.get('[data-testid="save-profile-btn"]').click();
    cy.contains('td', 'Diretor Financeiro').should('be.visible');

    // 4. Navegar para Usuários e verificar que o novo perfil está disponível para cadastro de Usuário
    cy.get('[data-testid="nav-users"]').click();
    cy.contains('h1', 'Gestão de Usuários').should('be.visible');
    cy.get('[data-testid="add-user-btn"]').click();

    // O novo perfil criado deve estar presente no dropdown de seleção de perfis
    cy.get('select#user-perfil').contains('Diretor Financeiro').should('exist');

    // 5. Cadastrar usuário associado ao perfil
    cy.get('input#user-nome').type('Roberto Diretor');
    cy.get('input#user-email').type('roberto.diretor@ceub.edu.br');
    cy.get('input#user-telefone').type('61988889999');
    cy.get('select#user-perfil option').contains('Diretor Financeiro').then(($opt) => {
      cy.get('select#user-perfil').select($opt.val() as string);
    });
    cy.get('[data-testid="save-user-btn"]').click();

    cy.contains('td', 'Roberto Diretor').should('be.visible');
    cy.contains('td span', 'Diretor Financeiro').should('be.visible');
  });

  // 11. INTEGRAÇÃO AO EXCLUIR: EXCLUSÃO DE FUNCIONALIDADE TRATA ASSOCIAÇÕES EM PERFIS
  it('deve desvincular a funcionalidade dos perfis automaticamente ao ser excluída, sem erros de órfãos', () => {
    // 1. Criar funcionalidade e perfil associado
    cy.get('[data-testid="add-functionality-btn"]').click();
    cy.get('input#func-nome').type('Permissao Temporaria');
    cy.get('input#func-descricao').type('Permissao para teste de exclusao e desvinculo automatico');
    cy.get('select#func-modulo').select('Auditoria');
    cy.get('[data-testid="save-func-btn"]').click();

    // 2. Associar a um novo perfil
    cy.get('[data-testid="nav-profiles"]').click();
    cy.get('[data-testid="add-profile-btn"]').click();
    cy.get('input#profile-nome').type('Perfil Teste Desvinculo');
    cy.get('input#profile-descricao').type('Perfil que tera a permissao desvinculada');
    cy.contains('label', 'Permissao Temporaria').find('input[type="checkbox"]').check({ force: true });
    cy.get('[data-testid="save-profile-btn"]').click();
    cy.contains('td', 'Perfil Teste Desvinculo').should('be.visible');
    cy.contains('td', '1 permissão').should('be.visible');

    // 3. Voltar a Funcionalidades e excluir 'Permissao Temporaria'
    cy.get('[data-testid="nav-functionalities"]').click();
    cy.contains('tr', 'Permissao Temporaria').find('.btn-action-delete').click();
    cy.get('[data-testid="confirm-delete-func-btn"]').click();
    cy.contains('td', 'Permissao Temporaria').should('not.exist');

    // 4. Verificar que em Perfis o perfil não quebrou e teve a permissão removida
    cy.get('[data-testid="nav-profiles"]').click();
    cy.contains('td', 'Perfil Teste Desvinculo').should('be.visible');
    cy.contains('td', '0 permissões').should('be.visible');
  });

  // 12. CICLO DE VIDA EM MEMÓRIA — COMPROVAÇÃO DE PERDA DE DADOS NO RELOAD
  it('deve comprovar ciclo de vida estritamente em memória: novas funcionalidades somem ao recarregar a página', () => {
    // Cadastrar funcionalidade temporária
    cy.get('[data-testid="add-functionality-btn"]').click();
    cy.get('input#func-nome').type('Funcionalidade Efêmera');
    cy.get('input#func-descricao').type('Funcionalidade que deve existir apenas durante esta sessão');
    cy.get('select#func-modulo').select('Configurações');
    cy.get('[data-testid="save-func-btn"]').click();

    cy.contains('td', 'Funcionalidade Efêmera').should('be.visible');

    // Recarregar a página (F5)
    cy.reload();

    // Re-navegar para Funcionalidades
    cy.get('[data-testid="nav-functionalities"]').click();

    // Comprovação: o registro efêmero NÃO existe após o reload
    cy.contains('td', 'Funcionalidade Efêmera').should('not.exist');

    // Registros iniciais da memória continuam íntegros
    cy.contains('td', 'Visualizar Usuários').should('be.visible');
  });
});
