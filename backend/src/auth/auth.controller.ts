import { Body, Controller, Get, HttpCode, HttpStatus, Post, Request, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Realizar login e obter token JWT',
    description: 'Valida credenciais (e-mail e senha) e retorna o token Bearer JWT assinado.',
  })
  @ApiResponse({ status: 200, description: 'Login efetuado com sucesso.', type: LoginResponseDto })
  @ApiResponse({ status: 401, description: 'Credenciais inválidas ou usuário inativo.' })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Consultar perfil do usuário autenticado',
    description: 'Retorna os dados do usuário autenticado a partir do token JWT no header Authorization.',
  })
  @ApiResponse({ status: 200, description: 'Dados do perfil autenticado.' })
  @ApiResponse({ status: 401, description: 'Não autorizado.' })
  async getMe(@Request() req: any) {
    return this.authService.getProfile(req.user.id);
  }
}
