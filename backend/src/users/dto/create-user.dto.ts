import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsIn, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'Ana Beatriz Souza',
    minLength: 3,
  })
  @IsNotEmpty({ message: 'O nome completo é obrigatório.' })
  @MinLength(3, { message: 'O nome deve conter no mínimo 3 caracteres.' })
  nome: string;

  @ApiProperty({
    description: 'E-mail corporativo único no sistema',
    example: 'ana.souza@ceub.edu.br',
  })
  @IsNotEmpty({ message: 'O e-mail é obrigatório.' })
  @IsEmail({}, { message: 'Informe um endereço de e-mail válido.' })
  email: string;

  @ApiProperty({
    description: 'Telefone de contato com DDD',
    example: '(61) 98765-4321',
  })
  @IsNotEmpty({ message: 'O telefone é obrigatório.' })
  telefone: string;

  @ApiProperty({
    description: 'Identificador do perfil associado',
    example: 'prof-operador',
  })
  @IsNotEmpty({ message: 'Selecione um perfil de acesso válido.' })
  perfilId: string;

  @ApiPropertyOptional({
    description: 'Status do usuário no sistema',
    enum: ['ativo', 'inativo'],
    default: 'ativo',
  })
  @IsOptional()
  @IsIn(['ativo', 'inativo'], { message: 'O status deve ser ativo ou inativo.' })
  status?: string = 'ativo';

  @ApiPropertyOptional({
    description: 'Senha inicial de acesso (se omitida, será 123456)',
    example: 'senhaForte@123',
    minLength: 6,
  })
  @IsOptional()
  @MinLength(6, { message: 'A senha deve conter no mínimo 6 caracteres.' })
  senha?: string;
}
