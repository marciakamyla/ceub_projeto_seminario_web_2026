import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ProfilesService', () => {
  let service: ProfilesService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      perfil: {
        findFirst: jest.fn(),
        findUnique: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
      perfilFuncionalidade: {
        createMany: jest.fn(),
        deleteMany: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProfilesService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<ProfilesService>(ProfilesService);
  });

  describe('create', () => {
    it('deve criar perfil e vincular permissões', async () => {
      prisma.perfil.findFirst.mockResolvedValue(null);
      prisma.perfil.create.mockResolvedValue({ id: 'prof-1', nome: 'Gerente' });
      prisma.perfilFuncionalidade.createMany.mockResolvedValue({ count: 2 });

      jest.spyOn(service, 'findOne').mockResolvedValue({
        id: 'prof-1',
        nome: 'Gerente',
        descricao: 'Desc',
        status: 'ativo',
        createdAt: new Date(),
        updatedAt: new Date(),
        usuariosCount: 0,
        funcionalidades: [],
        permissoesIds: ['func-1', 'func-2'],
      });

      const result = await service.create({
        nome: 'Gerente',
        descricao: 'Descricao',
        funcionalidadesIds: ['func-1', 'func-2'],
      });

      expect(result.id).toBe('prof-1');
      expect(prisma.perfilFuncionalidade.createMany).toHaveBeenCalledWith({
        data: [
          { perfilId: 'prof-1', funcionalidadeId: 'func-1' },
          { perfilId: 'prof-1', funcionalidadeId: 'func-2' },
        ],
      });
    });

    it('deve criar perfil sem permissões iniciais', async () => {
      prisma.perfil.findFirst.mockResolvedValue(null);
      prisma.perfil.create.mockResolvedValue({ id: 'prof-2', nome: 'Sem Perm' });

      jest.spyOn(service, 'findOne').mockResolvedValue({
        id: 'prof-2',
        nome: 'Sem Perm',
        descricao: 'Desc',
        status: 'inativo',
        createdAt: new Date(),
        updatedAt: new Date(),
        usuariosCount: 0,
        funcionalidades: [],
        permissoesIds: [],
      });

      const result = await service.create({
        nome: 'Sem Perm',
        descricao: 'Desc',
        status: 'inativo',
      });

      expect(result.id).toBe('prof-2');
      expect(prisma.perfilFuncionalidade.createMany).not.toHaveBeenCalled();
    });

    it('deve lançar ConflictException se o nome já estiver em uso', async () => {
      prisma.perfil.findFirst.mockResolvedValue({ id: 'prof-outro' });

      await expect(
        service.create({ nome: 'Gerente', descricao: 'Desc' }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findAll', () => {
    it('deve retornar perfis paginados com mapeamento de permissões e usuários', async () => {
      prisma.perfil.count.mockResolvedValue(5);
      prisma.perfil.findMany.mockResolvedValue([
        {
          id: 'prof-1',
          nome: 'Admin',
          descricao: 'Desc',
          status: 'ativo',
          _count: { usuarios: 3 },
          funcionalidades: [{ funcionalidadeId: 'func-1', funcionalidade: { id: 'func-1', nome: 'Perm' } }],
        },
      ]);

      const result = await service.findAll({});
      expect(result.total).toBe(5);
      expect(result.data[0].usuariosCount).toBe(3);
      expect(result.data[0].permissoesIds).toContain('func-1');
    });

    it('deve filtrar por status e search e ignorar status "todos"', async () => {
      prisma.perfil.count.mockResolvedValue(1);
      prisma.perfil.findMany.mockResolvedValue([]);

      await service.findAll({ status: 'ativo', search: 'Admin' });
      expect(prisma.perfil.count).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({ status: 'ativo' }),
        }),
      );

      await service.findAll({ status: 'todos', search: '' });
      expect(prisma.perfil.count).toHaveBeenCalledWith({ where: {} });
    });
  });

  describe('findOne', () => {
    it('deve lançar NotFoundException se o perfil não for localizado', async () => {
      prisma.perfil.findUnique.mockResolvedValue(null);
      await expect(service.findOne('inexistente')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('deve atualizar dados e sincronizar permissões', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({
        id: 'prof-1',
        nome: 'Nome Atual',
        descricao: 'Desc',
        status: 'ativo',
        createdAt: new Date(),
        updatedAt: new Date(),
        usuariosCount: 0,
        funcionalidades: [],
        permissoesIds: [],
      });
      prisma.perfil.findFirst.mockResolvedValue(null);
      prisma.perfil.update.mockResolvedValue({ id: 'prof-1' });

      await service.update('prof-1', {
        nome: 'Nome Atualizado',
        descricao: 'Desc Nova',
        status: 'inativo',
        funcionalidadesIds: ['func-novo'],
      });

      expect(prisma.perfilFuncionalidade.deleteMany).toHaveBeenCalledWith({
        where: { perfilId: 'prof-1' },
      });
      expect(prisma.perfilFuncionalidade.createMany).toHaveBeenCalledWith({
        data: [{ perfilId: 'prof-1', funcionalidadeId: 'func-novo' }],
      });
    });

    it('deve atualizar sem alterar permissões quando funcionalidadesIds não for informado', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({
        id: 'prof-1',
        nome: 'Nome',
        descricao: 'Desc',
        status: 'ativo',
        createdAt: new Date(),
        updatedAt: new Date(),
        usuariosCount: 0,
        funcionalidades: [],
        permissoesIds: [],
      });
      prisma.perfil.findFirst.mockResolvedValue(null);
      prisma.perfil.update.mockResolvedValue({ id: 'prof-1' });

      await service.update('prof-1', { descricao: 'So descricao' });

      expect(prisma.perfilFuncionalidade.deleteMany).not.toHaveBeenCalled();
    });

    it('deve lançar ConflictException se outro perfil tiver o mesmo nome', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({ id: 'prof-1' } as any);
      prisma.perfil.findFirst.mockResolvedValue({ id: 'outro-prof' });

      await expect(service.update('prof-1', { nome: 'Existente' })).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('remove', () => {
    it('deve impedir exclusão se houver usuários vinculados', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({
        id: 'prof-1',
        nome: 'Admin',
        descricao: 'Desc',
        status: 'ativo',
        createdAt: new Date(),
        updatedAt: new Date(),
        usuariosCount: 2,
        funcionalidades: [],
        permissoesIds: [],
      });

      await expect(service.remove('prof-1')).rejects.toThrow(ConflictException);
    });

    it('deve excluir perfil se não houver usuários vinculados', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({
        id: 'prof-1',
        nome: 'Vazio',
        descricao: 'Desc',
        status: 'ativo',
        createdAt: new Date(),
        updatedAt: new Date(),
        usuariosCount: 0,
        funcionalidades: [],
        permissoesIds: [],
      });
      prisma.perfilFuncionalidade.deleteMany.mockResolvedValue({ count: 0 });
      prisma.perfil.delete.mockResolvedValue({ id: 'prof-1' });

      const result = await service.remove('prof-1');
      expect(result.id).toBe('prof-1');
      expect(prisma.perfil.delete).toHaveBeenCalledWith({ where: { id: 'prof-1' } });
    });
  });
});
