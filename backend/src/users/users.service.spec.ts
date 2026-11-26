import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';

describe('UsersService', () => {
  let service: UsersService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      usuario: {
        findUnique: jest.fn(),
        findFirst: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
      perfil: {
        findUnique: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  describe('create', () => {
    it('deve cadastrar usuário com hash de senha customizada e sem expor a senha no retorno', async () => {
      prisma.usuario.findUnique.mockResolvedValue(null);
      prisma.perfil.findUnique.mockResolvedValue({ id: 'prof-1', nome: 'Admin' });
      prisma.usuario.create.mockResolvedValue({
        id: 'u-1',
        nome: 'Joao',
        email: 'joao@ceub.edu.br',
        telefone: '61988887777',
        status: 'ativo',
        perfilId: 'prof-1',
        senha: 'hash_criptografado',
        perfil: { id: 'prof-1', nome: 'Admin' },
      });

      const result = await service.create({
        nome: 'Joao',
        email: 'joao@ceub.edu.br',
        telefone: '61988887777',
        perfilId: 'prof-1',
        senha: 'senhaCustomizada123',
      });

      expect(result.id).toBe('u-1');
      expect((result as any).senha).toBeUndefined();
    });

    it('deve cadastrar usuário com senha padrão quando omitida', async () => {
      prisma.usuario.findUnique.mockResolvedValue(null);
      prisma.perfil.findUnique.mockResolvedValue({ id: 'prof-1', nome: 'Admin' });
      prisma.usuario.create.mockResolvedValue({
        id: 'u-2',
        nome: 'Maria',
        email: 'maria@ceub.edu.br',
        telefone: '61988887777',
        status: 'inativo',
        perfilId: 'prof-1',
        senha: 'hash_padrao',
        perfil: { id: 'prof-1', nome: 'Admin' },
      });

      const result = await service.create({
        nome: 'Maria',
        email: 'maria@ceub.edu.br',
        telefone: '61988887777',
        perfilId: 'prof-1',
        status: 'inativo',
      });

      expect(result.id).toBe('u-2');
    });

    it('deve lançar ConflictException se o e-mail já estiver cadastrado', async () => {
      prisma.usuario.findUnique.mockResolvedValue({ id: 'u-existente' });

      await expect(
        service.create({
          nome: 'Joao',
          email: 'duplicado@ceub.edu.br',
          telefone: '61988887777',
          perfilId: 'prof-1',
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('deve lançar BadRequestException se o perfil não existir', async () => {
      prisma.usuario.findUnique.mockResolvedValue(null);
      prisma.perfil.findUnique.mockResolvedValue(null);

      await expect(
        service.create({
          nome: 'Joao',
          email: 'joao@ceub.edu.br',
          telefone: '61988887777',
          perfilId: 'prof-inexistente',
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('findAll', () => {
    it('deve listar usuários paginados e sanitizados com paginação padrão', async () => {
      prisma.usuario.count.mockResolvedValue(20);
      prisma.usuario.findMany.mockResolvedValue([
        { id: 'u-1', nome: 'A', senha: 'hash', perfil: {} },
      ]);

      const result = await service.findAll({});
      expect(result.total).toBe(20);
      expect((result.data[0] as any).senha).toBeUndefined();
    });

    it('deve aplicar filtros de status, perfilId e search e ignorar filtros "todos"', async () => {
      prisma.usuario.count.mockResolvedValue(1);
      prisma.usuario.findMany.mockResolvedValue([]);

      await service.findAll({ status: 'ativo', perfilId: 'prof-1', search: 'Joao' });
      expect(prisma.usuario.count).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            status: 'ativo',
            perfilId: 'prof-1',
          }),
        }),
      );

      await service.findAll({ status: 'todos', perfilId: 'todos', search: '' });
      expect(prisma.usuario.count).toHaveBeenCalledWith({ where: {} });
    });
  });

  describe('findOne', () => {
    it('deve lançar NotFoundException quando o usuário não existir', async () => {
      prisma.usuario.findUnique.mockResolvedValue(null);
      await expect(service.findOne('inexistente')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('deve atualizar dados e nova senha do usuário com sucesso', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({ id: 'u-1' } as any);
      prisma.usuario.findFirst.mockResolvedValue(null);
      prisma.perfil.findUnique.mockResolvedValue({ id: 'prof-2' });
      prisma.usuario.update.mockResolvedValue({
        id: 'u-1',
        nome: 'Nome Novo',
        email: 'novo@ceub.edu.br',
        telefone: '61911112222',
        perfilId: 'prof-2',
        status: 'inativo',
        senha: 'novo_hash',
        perfil: {},
      });

      const result = await service.update('u-1', {
        nome: 'Nome Novo',
        email: 'novo@ceub.edu.br',
        telefone: '61911112222',
        perfilId: 'prof-2',
        status: 'inativo',
        senha: 'novaSenha123',
      });
      expect(result.nome).toBe('Nome Novo');
      expect((result as any).senha).toBeUndefined();
    });

    it('deve lançar ConflictException se outro usuário tiver o mesmo e-mail', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({ id: 'u-1' } as any);
      prisma.usuario.findFirst.mockResolvedValue({ id: 'outro-user' });

      await expect(
        service.update('u-1', { email: 'outro@ceub.edu.br' }),
      ).rejects.toThrow(ConflictException);
    });

    it('deve lançar BadRequestException se o novo perfilId for inválido', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({ id: 'u-1' } as any);
      prisma.perfil.findUnique.mockResolvedValue(null);

      await expect(
        service.update('u-1', { perfilId: 'invalido' }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('remove', () => {
    it('deve remover usuário e retornar dados sanitizados', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue({ id: 'u-1' } as any);
      prisma.usuario.delete.mockResolvedValue({ id: 'u-1', senha: 'hash', perfil: {} });

      const result = await service.remove('u-1');
      expect(result.id).toBe('u-1');
      expect((result as any).senha).toBeUndefined();
    });
  });
});
