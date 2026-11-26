import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { FunctionalitiesService } from './functionalities.service';
import { PrismaService } from '../prisma/prisma.service';

describe('FunctionalitiesService', () => {
  let service: FunctionalitiesService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      funcionalidade: {
        findFirst: jest.fn(),
        findUnique: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
      perfilFuncionalidade: {
        deleteMany: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FunctionalitiesService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<FunctionalitiesService>(FunctionalitiesService);
  });

  describe('create', () => {
    it('deve cadastrar funcionalidade com sucesso com status default', async () => {
      prisma.funcionalidade.findFirst.mockResolvedValue(null);
      const mockCreated = { id: 'func-1', nome: 'Nova Permissao', modulo: 'Teste', status: 'ativo' };
      prisma.funcionalidade.create.mockResolvedValue(mockCreated);

      const result = await service.create({
        nome: 'Nova Permissao',
        descricao: 'Descricao valida',
        modulo: 'Teste',
      });

      expect(result).toEqual(mockCreated);
      expect(prisma.funcionalidade.create).toHaveBeenCalledWith({
        data: {
          nome: 'Nova Permissao',
          descricao: 'Descricao valida',
          modulo: 'Teste',
          status: 'ativo',
        },
      });
    });

    it('deve cadastrar funcionalidade com status explicitamente inativo', async () => {
      prisma.funcionalidade.findFirst.mockResolvedValue(null);
      const mockCreated = { id: 'func-2', nome: 'Permissao Inativa', modulo: 'Teste', status: 'inativo' };
      prisma.funcionalidade.create.mockResolvedValue(mockCreated);

      const result = await service.create({
        nome: 'Permissao Inativa',
        descricao: 'Descricao valida',
        modulo: 'Teste',
        status: 'inativo',
      });

      expect(result.status).toBe('inativo');
    });

    it('deve lançar ConflictException se já existir funcionalidade com o mesmo nome', async () => {
      prisma.funcionalidade.findFirst.mockResolvedValue({ id: 'func-existente', nome: 'Duplicado' });

      await expect(
        service.create({
          nome: 'Duplicado',
          descricao: 'Descricao valida',
          modulo: 'Teste',
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findAll', () => {
    it('deve retornar lista paginada com paginação padrão calculada', async () => {
      prisma.funcionalidade.count.mockResolvedValue(15);
      prisma.funcionalidade.findMany.mockResolvedValue([{ id: 'f-1' }, { id: 'f-2' }]);

      const result = await service.findAll({});

      expect(result.data).toHaveLength(2);
      expect(result.total).toBe(15);
      expect(result.page).toBe(1);
      expect(result.limit).toBe(10);
      expect(result.totalPages).toBe(2);
    });

    it('deve aplicar filtros de status, modulo e busca por termo e ignorar filtros "todos"', async () => {
      prisma.funcionalidade.count.mockResolvedValue(1);
      prisma.funcionalidade.findMany.mockResolvedValue([{ id: 'f-1', nome: 'Auditoria' }]);

      const result = await service.findAll({
        search: 'Auditoria',
        status: 'ativo',
        modulo: 'Auditoria',
      });

      expect(result.total).toBe(1);

      // Testar ignorar "todos"
      await service.findAll({ status: 'todos', modulo: 'todos', search: '' });
      expect(prisma.funcionalidade.count).toHaveBeenCalledWith({ where: {} });
    });
  });

  describe('findOne', () => {
    it('deve retornar a funcionalidade quando existir', async () => {
      const mockItem = { id: 'func-1', nome: 'Teste' };
      prisma.funcionalidade.findUnique.mockResolvedValue(mockItem);

      const result = await service.findOne('func-1');
      expect(result).toEqual(mockItem);
    });

    it('deve lançar NotFoundException quando não existir', async () => {
      prisma.funcionalidade.findUnique.mockResolvedValue(null);
      await expect(service.findOne('inexistente')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('deve atualizar todos os campos da funcionalidade com sucesso', async () => {
      prisma.funcionalidade.findUnique.mockResolvedValue({ id: 'func-1', nome: 'Antigo' });
      prisma.funcionalidade.findFirst.mockResolvedValue(null);
      prisma.funcionalidade.update.mockResolvedValue({
        id: 'func-1',
        nome: 'Atualizado',
        descricao: 'Nova desc',
        modulo: 'Novo mod',
        status: 'inativo',
      });

      const result = await service.update('func-1', {
        nome: 'Atualizado',
        descricao: 'Nova desc',
        modulo: 'Novo mod',
        status: 'inativo',
      });
      expect(result.nome).toBe('Atualizado');
      expect(prisma.funcionalidade.update).toHaveBeenCalledWith({
        where: { id: 'func-1' },
        data: {
          nome: 'Atualizado',
          descricao: 'Nova desc',
          modulo: 'Novo mod',
          status: 'inativo',
        },
      });
    });

    it('deve lançar ConflictException se outro registro já tiver o mesmo nome', async () => {
      prisma.funcionalidade.findUnique.mockResolvedValue({ id: 'func-1', nome: 'Antigo' });
      prisma.funcionalidade.findFirst.mockResolvedValue({ id: 'func-outro', nome: 'Nome Existente' });

      await expect(service.update('func-1', { nome: 'Nome Existente' })).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('remove', () => {
    it('deve desvincular de perfis e deletar a funcionalidade', async () => {
      prisma.funcionalidade.findUnique.mockResolvedValue({ id: 'func-1', nome: 'Deletar' });
      prisma.perfilFuncionalidade.deleteMany.mockResolvedValue({ count: 1 });
      prisma.funcionalidade.delete.mockResolvedValue({ id: 'func-1' });

      const result = await service.remove('func-1');
      expect(prisma.perfilFuncionalidade.deleteMany).toHaveBeenCalledWith({
        where: { funcionalidadeId: 'func-1' },
      });
      expect(prisma.funcionalidade.delete).toHaveBeenCalledWith({ where: { id: 'func-1' } });
      expect(result.id).toBe('func-1');
    });
  });
});
