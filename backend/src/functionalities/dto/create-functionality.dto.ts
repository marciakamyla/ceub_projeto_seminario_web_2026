import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class CreateFunctionalityDto {
  @ApiProperty({
    description: 'Nome da funcionalidade / permissão',
    example: 'Aprovar Pedidos',
    minLength: 3,
  })
  @IsNotEmpty({ message: 'O nome da funcionalidade é obrigatório.' })
  @MinLength(3, { message: 'O nome deve conter no mínimo 3 caracteres.' })
  nome: string;

  @ApiProperty({
    description: 'Descrição detalhada da funcionalidade',
    example: 'Permite autorizar pedidos de compra com alçada especial',
    minLength: 5,
  })
  @IsNotEmpty({ message: 'A descrição da funcionalidade é obrigatória.' })
  @MinLength(5, { message: 'A descrição deve conter no mínimo 5 caracteres.' })
  descricao: string;

  @ApiProperty({
    description: 'Módulo do sistema ao qual pertence',
    example: 'Financeiro',
  })
  @IsNotEmpty({ message: 'O módulo ao qual pertence é obrigatório.' })
  modulo: string;

  @ApiPropertyOptional({
    description: 'Status da funcionalidade (ativo ou inativo)',
    enum: ['ativo', 'inativo'],
    default: 'ativo',
  })
  @IsOptional()
  @IsIn(['ativo', 'inativo'], { message: 'O status deve ser ativo ou inativo.' })
  status?: string = 'ativo';
}
