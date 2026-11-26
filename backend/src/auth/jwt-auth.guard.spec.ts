import { UnauthorizedException } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;

  beforeEach(() => {
    guard = new JwtAuthGuard();
  });

  it('deve retornar o usuário quando autenticação for bem sucedida', () => {
    const user = { id: 'u-1', email: 'test@ceub.edu.br' };
    const result = guard.handleRequest(null, user, null);
    expect(result).toBe(user);
  });

  it('deve lançar UnauthorizedException se user for nulo', () => {
    expect(() => guard.handleRequest(null, null, null)).toThrow(UnauthorizedException);
  });

  it('deve lançar o erro se err for fornecido', () => {
    const customErr = new Error('Erro de token');
    expect(() => guard.handleRequest(customErr, null, null)).toThrow(customErr);
  });
});
