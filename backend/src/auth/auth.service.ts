import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const user = await this.prisma.usuario.findUnique({
      where: { email: loginDto.email },
      include: {
        perfil: {
          include: {
            funcionalidades: {
              include: { funcionalidade: true },
            },
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas: e-mail ou senha incorretos.');
    }

    if (user.status !== 'ativo') {
      throw new UnauthorizedException('Acesso negado: este usuário está inativo.');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.senha, user.senha);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciais inválidas: e-mail ou senha incorretos.');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      nome: user.nome,
      perfilId: user.perfilId,
    };

    const token = this.jwtService.sign(payload);

    return {
      accessToken: token,
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        perfilNome: user.perfil?.nome || 'Sem Perfil',
        permissoes: user.perfil?.funcionalidades.map((pf) => pf.funcionalidade.id) || [],
      },
    };
  }

  async getProfile(userId: string) {
    const user = await this.prisma.usuario.findUnique({
      where: { id: userId },
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        status: true,
        perfil: {
          select: {
            id: true,
            nome: true,
            descricao: true,
            funcionalidades: {
              select: {
                funcionalidade: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Usuário não localizado.');
    }

    return user;
  }
}
