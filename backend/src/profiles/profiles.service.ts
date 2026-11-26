import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { FilterProfileDto } from './dto/filter-profile.dto';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';

@Injectable()
export class ProfilesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateProfileDto) {
    const existing = await this.prisma.perfil.findFirst({
      where: { nome: { equals: dto.nome.trim() } },
    });

    if (existing) {
      throw new ConflictException('Já existe um perfil cadastrado com este nome.');
    }

    const perfil = await this.prisma.perfil.create({
      data: {
        nome: dto.nome.trim(),
        descricao: dto.descricao.trim(),
        status: dto.status || 'ativo',
      },
    });

    if (dto.funcionalidadesIds && dto.funcionalidadesIds.length > 0) {
      const relData = dto.funcionalidadesIds.map((fId) => ({
        perfilId: perfil.id,
        funcionalidadeId: fId,
      }));

      await this.prisma.perfilFuncionalidade.createMany({
        data: relData,
      });
    }

    return this.findOne(perfil.id);
  }

  async findAll(filters: FilterProfileDto) {
    const page = Number(filters.page) || 1;
    const limit = Number(filters.limit) || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filters.status && filters.status !== 'todos') {
      where.status = filters.status;
    }

    if (filters.search && filters.search.trim() !== '') {
      const term = filters.search.trim();
      where.OR = [
        { nome: { contains: term } },
        { descricao: { contains: term } },
      ];
    }

    const [total, rawProfiles] = await Promise.all([
      this.prisma.perfil.count({ where }),
      this.prisma.perfil.findMany({
        where,
        skip,
        take: limit,
        orderBy: { nome: 'asc' },
        include: {
          funcionalidades: {
            include: { funcionalidade: true },
          },
          _count: {
            select: { usuarios: true },
          },
        },
      }),
    ]);

    const formatted = rawProfiles.map((p) => ({
      id: p.id,
      nome: p.nome,
      descricao: p.descricao,
      status: p.status,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      usuariosCount: p._count.usuarios,
      funcionalidades: p.funcionalidades.map((pf) => pf.funcionalidade),
      permissoesIds: p.funcionalidades.map((pf) => pf.funcionalidadeId),
    }));

    return new PaginatedResultDto(formatted, total, page, limit);
  }

  async findOne(id: string) {
    const perfil = await this.prisma.perfil.findUnique({
      where: { id },
      include: {
        funcionalidades: {
          include: { funcionalidade: true },
        },
        _count: {
          select: { usuarios: true },
        },
      },
    });

    if (!perfil) {
      throw new NotFoundException(`Perfil com identificador "${id}" não foi encontrado.`);
    }

    return {
      id: perfil.id,
      nome: perfil.nome,
      descricao: perfil.descricao,
      status: perfil.status,
      createdAt: perfil.createdAt,
      updatedAt: perfil.updatedAt,
      usuariosCount: perfil._count.usuarios,
      funcionalidades: perfil.funcionalidades.map((pf) => pf.funcionalidade),
      permissoesIds: perfil.funcionalidades.map((pf) => pf.funcionalidadeId),
    };
  }

  async update(id: string, dto: UpdateProfileDto) {
    await this.findOne(id);

    if (dto.nome) {
      const conflict = await this.prisma.perfil.findFirst({
        where: {
          nome: { equals: dto.nome.trim() },
          NOT: { id },
        },
      });

      if (conflict) {
        throw new ConflictException('Já existe outro perfil cadastrado com este nome.');
      }
    }

    await this.prisma.perfil.update({
      where: { id },
      data: {
        ...(dto.nome && { nome: dto.nome.trim() }),
        ...(dto.descricao && { descricao: dto.descricao.trim() }),
        ...(dto.status && { status: dto.status }),
      },
    });

    if (dto.funcionalidadesIds !== undefined) {
      // Sincroniza permissões
      await this.prisma.perfilFuncionalidade.deleteMany({
        where: { perfilId: id },
      });

      if (dto.funcionalidadesIds.length > 0) {
        const relData = dto.funcionalidadesIds.map((fId) => ({
          perfilId: id,
          funcionalidadeId: fId,
        }));

        await this.prisma.perfilFuncionalidade.createMany({
          data: relData,
        });
      }
    }

    return this.findOne(id);
  }

  async remove(id: string) {
    const perfil = await this.findOne(id);

    if (perfil.usuariosCount > 0) {
      throw new ConflictException(
        `Não é possível excluir o perfil "${perfil.nome}" pois existem ${perfil.usuariosCount} usuário(s) vinculado(s) a ele.`,
      );
    }

    await this.prisma.perfilFuncionalidade.deleteMany({
      where: { perfilId: id },
    });

    return this.prisma.perfil.delete({
      where: { id },
    });
  }
}
