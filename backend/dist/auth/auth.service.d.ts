import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    login(loginDto: LoginDto): Promise<LoginResponseDto>;
    getProfile(userId: string): Promise<{
        perfil: {
            id: string;
            nome: string;
            descricao: string;
            funcionalidades: {
                funcionalidade: {
                    id: string;
                    nome: string;
                    status: string;
                    createdAt: Date;
                    updatedAt: Date;
                    descricao: string;
                    modulo: string;
                };
            }[];
        };
        email: string;
        id: string;
        nome: string;
        telefone: string;
        status: string;
    }>;
}
