import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { FunctionalitiesService } from './functionalities.service';
import { CreateFunctionalityDto } from './dto/create-functionality.dto';
import { UpdateFunctionalityDto } from './dto/update-functionality.dto';
import { FilterFunctionalityDto } from './dto/filter-functionality.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Funcionalidades')
@Controller('functionalities')
export class FunctionalitiesController {
  constructor(private readonly functionalitiesService: FunctionalitiesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Cadastrar nova funcionalidade',
    description: 'Cria um novo registro de funcionalidade com módulo e status.',
  })
  @ApiResponse({ status: 201, description: 'Funcionalidade cadastrada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados de validação inválidos.' })
  @ApiResponse({ status: 409, description: 'Nome de funcionalidade já existente.' })
  create(@Body() createDto: CreateFunctionalityDto) {
    return this.functionalitiesService.create(createDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar funcionalidades com paginação e filtros',
    description: 'Retorna a listagem paginada com parâmetros page, limit, search, status e modulo.',
  })
  @ApiResponse({ status: 200, description: 'Lista paginada de funcionalidades.' })
  findAll(@Query() filters: FilterFunctionalityDto) {
    return this.functionalitiesService.findAll(filters);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar funcionalidade por ID',
    description: 'Retorna os detalhes de uma funcionalidade específica.',
  })
  @ApiResponse({ status: 200, description: 'Dados da funcionalidade.' })
  @ApiResponse({ status: 404, description: 'Funcionalidade não encontrada.' })
  findOne(@Param('id') id: string) {
    return this.functionalitiesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Atualizar funcionalidade existente',
    description: 'Atualiza parcialmente os campos de uma funcionalidade.',
  })
  @ApiResponse({ status: 200, description: 'Funcionalidade atualizada com sucesso.' })
  @ApiResponse({ status: 404, description: 'Funcionalidade não encontrada.' })
  @ApiResponse({ status: 409, description: 'Conflito de nome duplicado.' })
  update(@Param('id') id: string, @Body() updateDto: UpdateFunctionalityDto) {
    return this.functionalitiesService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Excluir funcionalidade',
    description: 'Remove uma funcionalidade e desvincula de quaisquer perfis associados.',
  })
  @ApiResponse({ status: 200, description: 'Funcionalidade excluída com sucesso.' })
  @ApiResponse({ status: 404, description: 'Funcionalidade não encontrada.' })
  remove(@Param('id') id: string) {
    return this.functionalitiesService.remove(id);
  }
}
