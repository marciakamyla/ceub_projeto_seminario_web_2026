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
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { FilterProfileDto } from './dto/filter-profile.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Perfis de Acesso')
@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Cadastrar novo perfil de acesso',
    description: 'Cria um novo perfil e vincula a lista de funcionalidades selecionadas.',
  })
  @ApiResponse({ status: 201, description: 'Perfil cadastrado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados de validação incorretos.' })
  @ApiResponse({ status: 409, description: 'Conflito: nome de perfil já cadastrado.' })
  create(@Body() createDto: CreateProfileDto) {
    return this.profilesService.create(createDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar perfis com paginação e filtros',
    description: 'Retorna perfis com parâmetros page, limit, search e status, incluindo contagem de usuários.',
  })
  @ApiResponse({ status: 200, description: 'Lista paginada de perfis.' })
  findAll(@Query() filters: FilterProfileDto) {
    return this.profilesService.findAll(filters);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar perfil por ID',
    description: 'Retorna os detalhes do perfil, incluindo permissões vinculadas e contagem de usuários.',
  })
  @ApiResponse({ status: 200, description: 'Dados do perfil.' })
  @ApiResponse({ status: 404, description: 'Perfil não encontrado.' })
  findOne(@Param('id') id: string) {
    return this.profilesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Atualizar perfil de acesso',
    description: 'Atualiza dados do perfil e suas funcionalidades associadas.',
  })
  @ApiResponse({ status: 200, description: 'Perfil atualizado com sucesso.' })
  @ApiResponse({ status: 404, description: 'Perfil não encontrado.' })
  @ApiResponse({ status: 409, description: 'Nome de perfil já existente.' })
  update(@Param('id') id: string, @Body() updateDto: UpdateProfileDto) {
    return this.profilesService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Excluir perfil de acesso',
    description: 'Exclui o perfil caso não possua usuários vinculados a ele.',
  })
  @ApiResponse({ status: 200, description: 'Perfil excluído com sucesso.' })
  @ApiResponse({ status: 404, description: 'Perfil não encontrado.' })
  @ApiResponse({ status: 409, description: 'Bloqueado: existem usuários vinculados ao perfil.' })
  remove(@Param('id') id: string) {
    return this.profilesService.remove(id);
  }
}
