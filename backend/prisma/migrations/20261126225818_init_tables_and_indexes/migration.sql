-- CreateTable
CREATE TABLE "tbl_001_usuarios" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ativo',
    "perfil_id" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "tbl_001_usuarios_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "tbl_002_perfis" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "tbl_002_perfis" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ativo',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "tbl_003_funcionalidades" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "modulo" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ativo',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "tbl_004_perfis_funcionalidades" (
    "perfil_id" TEXT NOT NULL,
    "funcionalidade_id" TEXT NOT NULL,
    "assigned_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY ("perfil_id", "funcionalidade_id"),
    CONSTRAINT "tbl_004_perfis_funcionalidades_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "tbl_002_perfis" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "tbl_004_perfis_funcionalidades_funcionalidade_id_fkey" FOREIGN KEY ("funcionalidade_id") REFERENCES "tbl_003_funcionalidades" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "tbl_001_usuarios_email_key" ON "tbl_001_usuarios"("email");

-- CreateIndex
CREATE INDEX "tbl_001_usuarios_status_idx" ON "tbl_001_usuarios"("status");

-- CreateIndex
CREATE INDEX "tbl_001_usuarios_nome_idx" ON "tbl_001_usuarios"("nome");

-- CreateIndex
CREATE INDEX "tbl_001_usuarios_perfil_id_idx" ON "tbl_001_usuarios"("perfil_id");

-- CreateIndex
CREATE UNIQUE INDEX "tbl_002_perfis_nome_key" ON "tbl_002_perfis"("nome");

-- CreateIndex
CREATE INDEX "tbl_002_perfis_status_idx" ON "tbl_002_perfis"("status");

-- CreateIndex
CREATE INDEX "tbl_002_perfis_nome_idx" ON "tbl_002_perfis"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "tbl_003_funcionalidades_nome_key" ON "tbl_003_funcionalidades"("nome");

-- CreateIndex
CREATE INDEX "tbl_003_funcionalidades_modulo_idx" ON "tbl_003_funcionalidades"("modulo");

-- CreateIndex
CREATE INDEX "tbl_003_funcionalidades_status_idx" ON "tbl_003_funcionalidades"("status");

-- CreateIndex
CREATE INDEX "tbl_003_funcionalidades_nome_idx" ON "tbl_003_funcionalidades"("nome");

-- CreateIndex
CREATE INDEX "tbl_004_perfis_funcionalidades_perfil_id_idx" ON "tbl_004_perfis_funcionalidades"("perfil_id");

-- CreateIndex
CREATE INDEX "tbl_004_perfis_funcionalidades_funcionalidade_id_idx" ON "tbl_004_perfis_funcionalidades"("funcionalidade_id");
