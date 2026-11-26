# Diretrizes do Projeto - Seminário Web 2026

## 1. Padrões Obrigatórios de Front-End

Para qualquer solicitação de criação, edição, estilização, manutenção ou refatoração de código front-end (componentes, telas, rotas, formulários, estilos e testes), siga OBRIGATORIAMENTE os seguintes padrões definidos na skill `.agents/skills/frontend-materialize/`:

1. **Acessibilidade (WCAG 2.1 Nível AA/AAA)**:
   - Contraste de cores mínimo de 4.5:1 para texto normal e 3:1 para componentes de UI.
   - Navegação por teclado completa (`Tab`, `Enter`, `Space`) com foco visível obrigatório (`:focus-visible`).
   - Formulários com `<label htmlFor>`, atributos `aria-invalid`, `aria-describedby` e alertas sonoros/leitores de tela via `role="alert"` / `aria-live="polite"`.
   - Textos alternativos (`alt`) em imagens e semântica HTML adequada.

2. **Desenvolvimento Mobile-First e Responsividade**:
   - Desenvolver interfaces iniciando pela menor resolução (smartphones a partir de 375px).
   - Sem quebras de layout, sem sobreposições e sem rolagem horizontal indesejada (`overflow-x`).
   - Adaptação fluida de menus, formulários, tabelas e botões para mobile, tablet e desktop.

3. **Framework Padrão de Estilização: Materialize CSS**:
   - O **Materialize CSS** é o framework oficial e obrigatório para estrutura e estilização de telas e componentes.
   - Utilizar o sistema de 12 colunas (`.container`, `.row`, `.col.s12.m6.l4`) e componentes (`.btn`, `.card`, `.input-field`, `nav`).
   - Não misturar frameworks conflitantes de UI.

4. **Identidade Visual Obrigatória (Cor Primária `#43054E`)**:
   - Aplicar a cor primária institucional `#43054E` em botões, links, elementos ativos, cabeçalhos, barras de navegação e indicadores de destaque.
   - Garantir contraste adequado (texto branco `#ffffff` sobre fundo `#43054E` com taxa de contraste de 15.2:1).

5. **Testes Automatizados com Cypress**:
   - Todo fluxo principal deve ser validado por testes E2E com Cypress.
   - Validar múltiplos viewports (mobile: `375x667`, tablet: `768x1024`, desktop: `1280x720`).
   - Validar interações, preenchimentos, validações de erro e navegação.

6. **Cobertura Mínima de Código de 80% (Code Coverage)**:
   - Métrica mínima inegociável de 80% em linhas, funções e branches.
   - Relatórios reais gerados pela execução dos testes via instrumentação Istanbul / `@cypress/code-coverage`.

---

## 2. Padrões Obrigatórios de Back-End

Para qualquer solicitação de criação, edição, manutenção ou refatoração de código back-end (módulos NestJS, serviços, controllers, DTOs, entidades, migrations, banco de dados e testes), siga OBRIGATORIAMENTE os seguintes padrões definidos na skill `.agents/skills/backend-nestjs/`:

1. **Framework e Arquitetura NestJS**:
   - NestJS com TypeScript, separação estrita de camadas (`Controller`, `Service`, `Module`, `DTO`).
   - Verbos HTTP semânticos e códigos de status apropriados.

2. **Prisma ORM e Convenção de Tabelas (`tbl_XXX_nome`)**:
   - Mapeamento estrito das tabelas: `tbl_001_usuarios`, `tbl_002_perfis`, `tbl_003_funcionalidades`, `tbl_004_perfis_funcionalidades`.
   - Migrations automatizadas via Prisma.

3. **Indexação Estratégica**:
   - Índices em chaves estrangeiras, campos de filtro (`status`, `modulo`, `nome`) e unicidade (`email`, `nome`).

4. **Paginação Obrigatória**:
   - Endpoints de listagem com parâmetros `page` e `limit`, retornando estrutura padronizada `{ data, page, limit, total, totalPages }`.

5. **Segurança de Alto Padrão**:
   - Hash seguro com `bcrypt` (senhas e hashes jamais expostos).
   - Autenticação JWT com `JwtAuthGuard`.
   - Validação e sanitização global com `class-validator` e `class-transformer`.
   - CORS restrito às origens do frontend.

6. **Swagger e Exportação para HD**:
   - Swagger em `/api/docs`.
   - Exportação de especificações `openapi.json` e `openapi.yaml` em `backend/docs/swagger/`.

7. **Testes Automatizados com Cobertura Mínima de 80%**:
   - Testes com Jest cobrindo no mínimo 80% de Statements, Branches, Funções e Linhas.
