import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';

describe('AuthService', () => {
  let service: AuthService;
  let prisma: any;
  let jwt: any;

  beforeEach(async () => {
    prisma = {
      usuario: {
        findUnique: jest.fn(),
      },
    };

    jwt = {
      sign: jest.fn().mockReturnValue('mock-jwt-token'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prisma },
        { provide: JwtService, useValue: jwt },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('deve realizar login com sucesso para credenciais válidas', async () => {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const mockUser = {
      id: 'user-1',
      nome: 'Admin',
      email: 'admin@ceub.edu.br',
      senha: hashedPassword,
      status: 'ativo',
      perfilId: 'prof-1',
      perfil: {
        nome: 'Administrador',
        funcionalidades: [{ funcionalidade: { id: 'func-1' } }],
      },
    };

    prisma.usuario.findUnique.mockResolvedValue(mockUser);

    const result = await service.login({ email: 'admin@ceub.edu.br', senha: 'admin123' });

    expect(result.accessToken).toBe('mock-jwt-token');
    expect(result.user.email).toBe('admin@ceub.edu.br');
    expect(result.user.permissoes).toContain('func-1');
  });

  it('deve realizar login com perfil nulo ou sem funcionalidades', async () => {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const mockUser = {
      id: 'user-sem-perfil',
      nome: 'Sem Perfil',
      email: 'semperfil@ceub.edu.br',
      senha: hashedPassword,
      status: 'ativo',
      perfilId: null,
      perfil: null,
    };

    prisma.usuario.findUnique.mockResolvedValue(mockUser);

    const result = await service.login({ email: 'semperfil@ceub.edu.br', senha: 'admin123' });

    expect(result.accessToken).toBe('mock-jwt-token');
    expect(result.user.perfilNome).toBe('Sem Perfil');
    expect(result.user.permissoes).toEqual([]);
  });

  it('deve lançar UnauthorizedException se usuário não existir', async () => {
    prisma.usuario.findUnique.mockResolvedValue(null);

    await expect(
      service.login({ email: 'inexistente@ceub.edu.br', senha: '123' }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('deve lançar UnauthorizedException se usuário estiver inativo', async () => {
    prisma.usuario.findUnique.mockResolvedValue({
      id: 'user-inativo',
      status: 'inativo',
    });

    await expect(
      service.login({ email: 'inativo@ceub.edu.br', senha: '123' }),
    ).rejects.toThrow('Acesso negado: este usuário está inativo.');
  });

  it('deve lançar UnauthorizedException se a senha for incorreta', async () => {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    prisma.usuario.findUnique.mockResolvedValue({
      id: 'user-1',
      status: 'ativo',
      senha: hashedPassword,
    });

    await expect(
      service.login({ email: 'admin@ceub.edu.br', senha: 'senha_errada' }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('deve obter o perfil do usuário por getProfile', async () => {
    const mockUser = { id: 'user-1', nome: 'Admin' };
    prisma.usuario.findUnique.mockResolvedValue(mockUser);

    const result = await service.getProfile('user-1');
    expect(result).toEqual(mockUser);
  });

  it('deve lançar UnauthorizedException em getProfile se usuário não for encontrado', async () => {
    prisma.usuario.findUnique.mockResolvedValue(null);

    await expect(service.getProfile('inexistente')).rejects.toThrow(UnauthorizedException);
  });
});
