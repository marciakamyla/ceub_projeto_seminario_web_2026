import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Iniciando Seed do Banco de Dados ---');

  // 1. Funcionalidades Iniciais
  const functionalitiesData = [
    { id: 'func-users-read', nome: 'Visualizar Usuários', descricao: 'Permite consultar e pesquisar a lista de usuários', modulo: 'Usuários', status: 'ativo' },
    { id: 'func-users-manage', nome: 'Gerenciar Usuários', descricao: 'Permite criar, editar e excluir registros de usuários', modulo: 'Usuários', status: 'ativo' },
    { id: 'func-profiles-read', nome: 'Visualizar Perfis', descricao: 'Permite consultar e pesquisar os perfis de acesso', modulo: 'Perfis', status: 'ativo' },
    { id: 'func-profiles-manage', nome: 'Gerenciar Perfis', descricao: 'Permite criar, editar e excluir perfis e suas permissões', modulo: 'Perfis', status: 'ativo' },
    { id: 'func-audit-read', nome: 'Consultar Auditoria', descricao: 'Permite visualizar logs de auditoria e trilha de segurança', modulo: 'Auditoria', status: 'ativo' },
    { id: 'func-reports-read', nome: 'Visualizar Relatórios', descricao: 'Permite consultar dashboards e relatórios analíticos', modulo: 'Relatórios', status: 'ativo' },
    { id: 'func-settings-manage', nome: 'Gerenciar Configurações', descricao: 'Permite alterar parâmetros globais do sistema', modulo: 'Configurações', status: 'ativo' },
  ];

  for (const func of functionalitiesData) {
    await prisma.funcionalidade.upsert({
      where: { id: func.id },
      update: {},
      create: func,
    });
  }
  console.log('Funcionalidades semeadas com sucesso.');

  // 2. Perfis Iniciais
  const adminProfile = await prisma.perfil.upsert({
    where: { nome: 'Administrador' },
    update: {},
    create: {
      id: 'prof-admin',
      nome: 'Administrador',
      descricao: 'Acesso total a todas as funcionalidades e configurações',
      status: 'ativo',
    },
  });

  const operadorProfile = await prisma.perfil.upsert({
    where: { nome: 'Operador' },
    update: {},
    create: {
      id: 'prof-operador',
      nome: 'Operador',
      descricao: 'Acesso às operações diárias e cadastros do sistema',
      status: 'ativo',
    },
  });

  const auditorProfile = await prisma.perfil.upsert({
    where: { nome: 'Auditor' },
    update: {},
    create: {
      id: 'prof-auditor',
      nome: 'Auditor',
      descricao: 'Acesso somente leitura para relatórios e auditoria',
      status: 'ativo',
    },
  });

  // Associar todas as funcionalidades ao Administrador
  for (const func of functionalitiesData) {
    await prisma.perfilFuncionalidade.upsert({
      where: {
        perfilId_funcionalidadeId: {
          perfilId: adminProfile.id,
          funcionalidadeId: func.id,
        },
      },
      update: {},
      create: {
        perfilId: adminProfile.id,
        funcionalidadeId: func.id,
      },
    });
  }

  // Associar leitura e usuários ao Operador
  const operadorFuncs = ['func-users-read', 'func-users-manage', 'func-profiles-read'];
  for (const fId of operadorFuncs) {
    await prisma.perfilFuncionalidade.upsert({
      where: {
        perfilId_funcionalidadeId: {
          perfilId: operadorProfile.id,
          funcionalidadeId: fId,
        },
      },
      update: {},
      create: {
        perfilId: operadorProfile.id,
        funcionalidadeId: fId,
      },
    });
  }

  // Associar somente leitura ao Auditor
  const auditorFuncs = ['func-users-read', 'func-profiles-read', 'func-audit-read', 'func-reports-read'];
  for (const fId of auditorFuncs) {
    await prisma.perfilFuncionalidade.upsert({
      where: {
        perfilId_funcionalidadeId: {
          perfilId: auditorProfile.id,
          funcionalidadeId: fId,
        },
      },
      update: {},
      create: {
        perfilId: auditorProfile.id,
        funcionalidadeId: fId,
      },
    });
  }
  console.log('Perfis e permissões semeados com sucesso.');

  // 3. Usuário Administrador Inicial
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('admin123', salt);

  await prisma.usuario.upsert({
    where: { email: 'admin@ceub.edu.br' },
    update: {},
    create: {
      id: 'user-admin',
      nome: 'Administrador do Sistema',
      email: 'admin@ceub.edu.br',
      telefone: '(61) 98765-4321',
      senha: hashedPassword,
      status: 'ativo',
      perfilId: adminProfile.id,
    },
  });

  await prisma.usuario.upsert({
    where: { email: 'maria.silva@ceub.edu.br' },
    update: {},
    create: {
      id: 'user-maria',
      nome: 'Maria Silva',
      email: 'maria.silva@ceub.edu.br',
      telefone: '(61) 99876-5432',
      senha: hashedPassword,
      status: 'ativo',
      perfilId: operadorProfile.id,
    },
  });

  await prisma.usuario.upsert({
    where: { email: 'carlos.oliveira@ceub.edu.br' },
    update: {},
    create: {
      id: 'user-carlos',
      nome: 'Carlos Oliveira',
      email: 'carlos.oliveira@ceub.edu.br',
      telefone: '(61) 91234-5678',
      senha: hashedPassword,
      status: 'ativo',
      perfilId: auditorProfile.id,
    },
  });

  console.log('Usuários semeados com sucesso.');
  console.log('--- Seed Concluído com Sucesso ---');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
