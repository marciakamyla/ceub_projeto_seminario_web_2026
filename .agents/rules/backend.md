# Regras Obrigatórias de Desenvolvimento Back-End

Para qualquer solicitação de criação, edição, manutenção ou refatoração de código back-end (módulos NestJS, serviços, controllers, DTOs, entidades, migrations, banco de dados e testes), siga OBRIGATORIAMENTE os seguintes padrões:

1. **Framework e Arquitetura NestJS**:
   - NestJS com TypeScript, separação estrita de camadas (`Controller`, `Service`, `Module`, `DTO`).
   - Respostas semânticas e códigos de status HTTP apropriados (`201` no POST, `200` no GET/PATCH, `200`/`204` no DELETE, `400` em erros de validação, `401` em credenciais inválidas, `404` em recurso não encontrado, `409` em conflito).

2. **Prisma ORM e Convenção de Tabelas (`tbl_XXX_nome`)**:
   - Todas as tabelas devem usar obrigatoriamente a convenção `tbl_XXX_nome` (ex: `tbl_001_usuarios`, `tbl_002_perfis`, `tbl_003_funcionalidades`, `tbl_004_perfis_funcionalidades`).
   - Migrations automatizadas via Prisma.

3. **Indexação Estratégica**:
   - Índices em chaves estrangeiras, campos de filtro (`status`, `modulo`, `nome`) e unicidade (`email`, `nome`).

4. **Paginação Obrigatória**:
   - Endpoints de listagem com parâmetros `page` e `limit`, retornando `{ data, page, limit, total, totalPages }`.

5. **Segurança de Alto Padrão**:
   - Senhas com hash `bcrypt` (nunca expostas em saídas ou logs).
   - Autenticação JWT com `JwtAuthGuard`.
   - Validação rigorosa via `class-validator` e `class-transformer`.
   - CORS restrito às origens locais do frontend.

6. **Documentação Swagger e Arquivos de Entrega**:
   - Swagger disponível localmente em `/api/docs`.
   - Exportação de `openapi.json` e `openapi.yaml` em `backend/docs/swagger/`.

7. **Testes Automatizados com Cobertura Mínima de 80%**:
   - Testes unitários e de integração com Jest cobrindo 100% dos fluxos principais.
   - Métrica mínima inegociável de 80% em Statements, Branches, Funções e Linhas.
