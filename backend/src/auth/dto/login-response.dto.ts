import { ApiProperty } from '@nestjs/swagger';

export class UserPayloadDto {
  @ApiProperty({ example: 'user-admin' })
  id: string;

  @ApiProperty({ example: 'Administrador do Sistema' })
  nome: string;

  @ApiProperty({ example: 'admin@ceub.edu.br' })
  email: string;

  @ApiProperty({ example: 'Administrador' })
  perfilNome: string;

  @ApiProperty({ example: ['func-users-read', 'func-users-manage'] })
  permissoes: string[];
}

export class LoginResponseDto {
  @ApiProperty({
    description: 'Token de autenticação JWT assinado',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  accessToken: string;

  @ApiProperty({ description: 'Dados resumidos do usuário autenticado' })
  user: UserPayloadDto;
}
