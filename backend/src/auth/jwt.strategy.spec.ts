import { UnauthorizedException } from '@nestjs/common';
import { JwtStrategy } from './jwt.strategy';

describe('JwtStrategy', () => {
  let strategy: JwtStrategy;
  let prisma: any;

  beforeEach(() => {
    prisma = {
      usuario: {
        findUnique: jest.fn(),
      },
    };
    strategy = new JwtStrategy(prisma);
  });

  it('deve retornar dados do usuário autenticado e suas permissões quando válido', async () => {
    prisma.usuario.findUnique.mockResolvedValue({
      id: 'u-1',
      nome: 'Admin',
      email: 'admin@ceub.edu.br',
      status: 'ativo',
      perfilId: 'prof-1',
      perfil: {
        nome: 'Administrador',
        funcionalidades: [
          { funcionalidade: { id: 'func-1' } },
          { funcionalidade: { id: 'func-2' } },
        ],
      },
    });

    const result = await strategy.validate({
      sub: 'u-1',
      email: 'admin@ceub.edu.br',
      nome: 'Admin',
      perfilId: 'prof-1',
    });

    expect(result.id).toBe('u-1');
    expect(result.perfilNome).toBe('Administrador');
    expect(result.permissoes).toEqual(['func-1', 'func-2']);
  });

  it('deve retornar perfilNome vazio e permissões vazias se o usuário não tiver perfil associado', async () => {
    prisma.usuario.findUnique.mockResolvedValue({
      id: 'u-1',
      nome: 'Admin',
      email: 'admin@ceub.edu.br',
      status: 'ativo',
      perfilId: 'prof-1',
      perfil: null,
    });

    const result = await strategy.validate({
      sub: 'u-1',
      email: 'admin@ceub.edu.br',
      nome: 'Admin',
      perfilId: 'prof-1',
    });

    expect(result.perfilNome).toBeUndefined();
    expect(result.permissoes).toEqual([]);
  });

  it('deve lançar UnauthorizedException se o usuário não for encontrado', async () => {
    prisma.usuario.findUnique.mockResolvedValue(null);

    await expect(
      strategy.validate({ sub: 'inexistente', email: 'a@a.com', nome: 'A', perfilId: 'p' }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('deve lançar UnauthorizedException se o usuário estiver inativo', async () => {
    prisma.usuario.findUnique.mockResolvedValue({
      id: 'u-inativo',
      status: 'inativo',
    });

    await expect(
      strategy.validate({ sub: 'u-inativo', email: 'a@a.com', nome: 'A', perfilId: 'p' }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
