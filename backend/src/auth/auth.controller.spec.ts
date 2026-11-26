import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: any;

  beforeEach(async () => {
    authService = {
      login: jest.fn(),
      getProfile: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('deve chamar authService.login no endpoint de login', async () => {
    const mockResponse = { accessToken: 'token', user: {} as any };
    authService.login.mockResolvedValue(mockResponse);

    const result = await controller.login({ email: 'admin@ceub.edu.br', senha: '123' });
    expect(result).toBe(mockResponse);
    expect(authService.login).toHaveBeenCalledWith({ email: 'admin@ceub.edu.br', senha: '123' });
  });

  it('deve chamar authService.getProfile no endpoint /me', async () => {
    const mockUser = { id: 'user-1' };
    authService.getProfile.mockResolvedValue(mockUser);

    const result = await controller.getMe({ user: { id: 'user-1' } });
    expect(result).toBe(mockUser);
    expect(authService.getProfile).toHaveBeenCalledWith('user-1');
  });
});
