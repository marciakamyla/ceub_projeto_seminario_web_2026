"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
const prisma_service_1 = require("../prisma/prisma.service");
let AuthService = class AuthService {
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async login(loginDto) {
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
            throw new common_1.UnauthorizedException('Credenciais inválidas: e-mail ou senha incorretos.');
        }
        if (user.status !== 'ativo') {
            throw new common_1.UnauthorizedException('Acesso negado: este usuário está inativo.');
        }
        const isPasswordValid = await bcrypt.compare(loginDto.senha, user.senha);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Credenciais inválidas: e-mail ou senha incorretos.');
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
    async getProfile(userId) {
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
            throw new common_1.UnauthorizedException('Usuário não localizado.');
        }
        return user;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map