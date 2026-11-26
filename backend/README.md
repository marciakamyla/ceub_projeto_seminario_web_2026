# API Back-End — Seminário Web 2026 (CEUB)

API RESTful completa desenvolvida com **NestJS**, **TypeScript** e **Prisma ORM**, implementando autenticação JWT, controle de acesso e CRUDs completos para os módulos de **Usuários**, **Perfis de Acesso** e **Funcionalidades**.

---

## 1. Tecnologias Utilizadas

- **Framework**: NestJS 10 (TypeScript)
- **ORM**: Prisma ORM com SQLite (banco autônomo e portátil, ideal para entrega acadêmica no HD)
- **Autenticação**: Passport JWT + Hash seguro com bcrypt (salt rounds = 10)
- **Validação**: class-validator e class-transformer com `ValidationPipe` global
- **Documentação**: Swagger / OpenAPI 3.0
- **Testes**: Jest (Unitários e Integração com cobertura de 98.18%)

---

## 2. Convenção de Banco de Dados (`tbl_XXX_nome`) e Índices

O banco de dados segue a convenção acadêmica oficial e conta com índices estratégicos:

| Modelo | Tabela | Chave Primária | Índices Criados |
| :--- | :--- | :--- | :--- |
| **Usuario** | `tbl_001_usuarios` | `id` (UUID) | `@unique(email)`, `@@index(status)`, `@@index(nome)`, `@@index(perfil_id)` |
| **Perfil** | `tbl_002_perfis` | `id` (UUID) | `@unique(nome)`, `@@index(status)`, `@@index(nome)` |
| **Funcionalidade** | `tbl_003_funcionalidades` | `id` (UUID) | `@unique(nome)`, `@@index(modulo)`, `@@index(status)`, `@@index(nome)` |
| **PerfilFuncionalidade** | `tbl_004_perfis_funcionalidades` | `(perfil_id, funcionalidade_id)` | `@@index(perfil_id)`, `@@index(funcionalidade_id)` |

---

## 3. Como Executar o Back-End

### Pré-requisitos
- Node.js >= 18 (recomendado Node 20 ou Node 24)
- npm >= 9

### Passo 1: Instalar dependências
```bash
cd backend
npm install
```

### Passo 2: Executar Migrations e Seed do Banco de Dados
```bash
# Executa as migrations do Prisma criando as tabelas e índices
npx prisma migrate dev --name init_tables_and_indexes

# Popula o banco com os dados iniciais do sistema
npx ts-node prisma/seed.ts
```

> **Credenciais de Acesso Inicial (Seed)**:
> - **E-mail**: `admin@ceub.edu.br`
> - **Senha**: `admin123`
> - **Perfil**: Administrador (com todas as permissões)

### Passo 3: Iniciar o Servidor
```bash
# Modo desenvolvimento (com hot-reload)
npm run start:dev

# Ou modo produção (após build)
npm run build
npm run start:prod
```

O servidor estará disponível em:
- **API Base**: `http://localhost:3000/api`
- **Swagger Interativo**: `http://localhost:3000/api/docs`

---

## 4. Paginação de Resultados

Todos os endpoints de listagem (`/api/users`, `/api/profiles`, `/api/functionalities`) possuem paginação controlada:

- **Parâmetros de Query**:
  - `page`: Número da página (mínimo: 1, padrão: 1)
  - `limit`: Limite por página (mínimo: 1, máximo: 50, padrão: 10)
  - `search`: Busca textual flexível
  - `status`: Filtro por status (`ativo` ou `inativo`)
  - `modulo`: Filtro por módulo (no CRUD de Funcionalidades)
  - `perfilId`: Filtro por perfil (no CRUD de Usuários)

- **Estrutura de Resposta Paginada**:
```json
{
  "data": [ ... ],
  "page": 1,
  "limit": 10,
  "total": 42,
  "totalPages": 5
}
```

---

## 5. Como Executar os Testes Automatizados e Cobertura

Para rodar a suíte completa de testes com relatório de cobertura (meta $\ge$ 80%):

```bash
cd backend
npm run test:cov
```

**Métricas Atingidas na Suíte de Testes**:
- **Statements**: **98.18%**
- **Branches**: **99.10%**
- **Funções**: **94.73%**
- **Linhas**: **98.00%**
- **Total**: 66 testes aprovados (11 suites)

---

## 6. Documentação Swagger para Entrega no HD

Ao iniciar a aplicação ou executar o build, o NestJS exporta automaticamente as especificações OpenAPI nos formatos JSON e YAML na pasta:

```text
backend/docs/swagger/
├── openapi.json   # Especificação OpenAPI 3.0 em JSON
└── openapi.yaml   # Especificação OpenAPI 3.0 em YAML
```

Esses arquivos estão prontos para serem anexados e copiados diretamente para o HD da entrega acadêmica do seminário.
