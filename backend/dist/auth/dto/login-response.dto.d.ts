export declare class UserPayloadDto {
    id: string;
    nome: string;
    email: string;
    perfilNome: string;
    permissoes: string[];
}
export declare class LoginResponseDto {
    accessToken: string;
    user: UserPayloadDto;
}
