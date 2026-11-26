import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, IsIn, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty({
    description: 'Nome do perfil de acesso',
    example: 'Gerente Financeiro',
    minLength: 3,
  })
  @IsNotEmpty({ message: 'O nome do perfil é obrigatório.' })
  @MinLength(3, { message: 'O nome do perfil deve conter no mínimo 3 caracteres.' })
  nome: string;

  @ApiProperty({
    description: 'Descrição do escopo do perfil',
    example: 'Acesso a relatórios e aprovação de pagamentos',
    minLength: 5,
  })
  @IsNotEmpty({ message: 'A descrição do perfil é obrigatória.' })
  @MinLength(5, { message: 'A descrição deve conter no mínimo 5 caracteres.' })
  descricao: string;

  @ApiPropertyOptional({
    description: 'Status do perfil (ativo ou inativo)',
    enum: ['ativo', 'inativo'],
    default: 'ativo',
  })
  @IsOptional()
  @IsIn(['ativo', 'inativo'], { message: 'O status deve ser ativo ou inativo.' })
  status?: string = 'ativo';

  @ApiPropertyOptional({
    description: 'Lista de IDs de funcionalidades associadas ao perfil',
    example: ['func-users-read', 'func-reports-read'],
    type: [String],
  })
  @IsOptional()
  @IsArray({ message: 'funcionalidadesIds deve ser uma lista de strings.' })
  @IsString({ each: true, message: 'Cada identificador de funcionalidade deve ser uma string.' })
  funcionalidadesIds?: string[] = [];
}
