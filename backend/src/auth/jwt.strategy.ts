import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../prisma/prisma.service';

export interface JwtPayload {
  sub: string;
  email: string;
  nome: string;
  perfilId: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'seminario-web-ceub-2026-super-secret-key-128bits',
    });
  }

  async validate(payload: JwtPayload) {
    const user = await this.prisma.usuario.findUnique({
      where: { id: payload.sub },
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

    if (!user || user.status !== 'ativo') {
      throw new UnauthorizedException('Usuário inativo ou não autorizado.');
    }

    return {
      id: user.id,
      nome: user.nome,
      email: user.email,
      perfilId: user.perfilId,
      perfilNome: user.perfil?.nome,
      permissoes: user.perfil?.funcionalidades.map((pf) => pf.funcionalidade.id) || [],
    };
  }
}
