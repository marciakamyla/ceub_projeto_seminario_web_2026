import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<LoginResponseDto>;
    getMe(req: any): Promise<{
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
