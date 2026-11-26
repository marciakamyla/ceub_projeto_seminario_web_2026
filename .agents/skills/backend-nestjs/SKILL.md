---
name: backend-nestjs
description: >-
  Skill padrão e obrigatória para desenvolvimento Back-end no projeto Seminário Web 2026.
  Use SEMPRE que o usuário solicitar criação, manutenção, refatoração ou testes da API e banco de dados.
  Abrange NestJS, TypeScript, Prisma ORM, nomenclatura de tabelas tbl_XXX_nome, paginação de resultados,
  indexação de banco de dados, segurança com JWT e bcrypt, documentação Swagger/OpenAPI e cobertura mínima de 80%.
---

# Padrão Obrigatório de Back-End: NestJS, TypeScript, Prisma ORM, Segurança e Swagger

Esta skill estabelece as diretrizes arquiteturais, padrões de código, convenções de banco de dados e requisitos de segurança inegociáveis para a API Back-End do projeto **Seminário Web 2026**.

---

## 1. Princípios e Requisitos Obrigatórios

### 1.1 Arquitetura e Tecnologias
- **Framework**: NestJS com TypeScript estruturado em módulos (`Module`, `Controller`, `Service`).
- **ORM**: Prisma ORM com tipagem forte e migrations automatizadas.
- **Banco de Dados**: SQLite / PostgreSQL com convenção formal de tabelas e índices.
- **Padrão de API**: RESTful, utilizando os verbos HTTP semânticos:
  - `POST`: Criação de recursos (código `201 Created`).
  - `GET`: Listagem paginada e consulta individual (código `200 OK` ou `404 Not Found`).
  - `PATCH` / `PUT`: Atualização de recursos (código `200 OK`).
  - `DELETE`: Exclusão de recursos (código `200 OK` ou `204 No Content`).

### 1.2 Nomenclatura Obrigatória de Banco de Dados (`tbl_XXX_nome`)
- Toda tabela mapeada no banco de dados deve utilizar obrigatoriamente a convenção apresentada na disciplina:
  - `tbl_001_usuarios`
  - `tbl_002_perfis`
  - `tbl_003_funcionalidades`
  - `tbl_004_perfis_funcionalidades` (junção de relação N:M)
- Os nomes de colunas devem seguir `snake_case` no banco (mapeados com `@map`) e `camelCase` nos modelos TypeScript.

### 1.3 Indexação do Banco de Dados
- Criar índices apropriados (`@@index` ou `@unique`) em:
  - Chaves de unicidade (ex: e-mail de usuários, nome de perfil, nome de funcionalidade).
  - Chaves estrangeiras (ex: `perfilId` na tabela de usuários).
  - Campos frequentes de filtro e ordenação (ex: `status`, `modulo`, `nome`).
- As alterações de esquema devem ser versionadas através do Prisma Migrations (`prisma migrate dev`).

### 1.4 Paginação Obrigatória
- Todos os endpoints de listagem devem implementar paginação utilizando os parâmetros de query:
  - `page`: Número da página (inteiro >= 1, padrão: 1).
  - `limit`: Quantidade de registros por página (inteiro de 1 a 50, padrão: 10).
- Estrutura obrigatória de resposta:
  ```json
  {
    "data": [ ... ],
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5
  }
  ```

### 1.5 Segurança e Autenticação
- **Hash de Senhas**: Utilizar algoritmo robusto (`bcrypt` com salt rounds >= 10).
- **Nunca Expor Credenciais**: Senhas ou hashes nunca devem constar em respostas JSON, DTOs de saída ou logs.
- **Autenticação**: JSON Web Token (JWT) com assinatura configurada via variável de ambiente (`JWT_SECRET`).
- **Guards e Autorização**: Proteger rotas autenticadas com `JwtAuthGuard`.
- **Validação e Sanitização**: Utilizar `ValidationPipe` global do NestJS com `class-validator` e `class-transformer` (`whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`).
- **Proteção contra Injeção de Dados e XSS**: Sanitização de entradas e uso de queries parametrizadas via Prisma ORM.
- **CORS**: Habilitado explicitamente para as origens do frontend (`http://localhost:5173`, `http://localhost:5174`).

### 1.6 Swagger / OpenAPI
- Todos os endpoints devem ser amplamente documentados via `@nestjs/swagger`.
- Interface Swagger acessível em `/api/docs`.
- Exportação de especificações em arquivo para entrega acadêmica no HD:
  - `backend/docs/swagger/openapi.json`
  - `backend/docs/swagger/openapi.yaml`

### 1.7 Testes Automatizados e Cobertura Mínima de 80%
- Testes unitários para Services e Controllers com Jest.
- Testes E2E / Integração cobrindo os CRUDs, autenticação, paginação e tratamento de exceções.
- Cobertura mínima obrigatória comprovada por relatórios de **80%** (Statements, Branches, Funções e Linhas).
