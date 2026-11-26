import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFunctionalityDto } from './dto/create-functionality.dto';
import { UpdateFunctionalityDto } from './dto/update-functionality.dto';
import { FilterFunctionalityDto } from './dto/filter-functionality.dto';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';

@Injectable()
export class FunctionalitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateFunctionalityDto) {
    const existing = await this.prisma.funcionalidade.findFirst({
      where: { nome: { equals: dto.nome.trim() } },
    });

    if (existing) {
      throw new ConflictException('Já existe uma funcionalidade cadastrada com este nome.');
    }

    return this.prisma.funcionalidade.create({
      data: {
        nome: dto.nome.trim(),
        descricao: dto.descricao.trim(),
        modulo: dto.modulo.trim(),
        status: dto.status || 'ativo',
      },
    });
  }

  async findAll(filters: FilterFunctionalityDto) {
    const page = Number(filters.page) || 1;
    const limit = Number(filters.limit) || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filters.status && filters.status !== 'todos') {
      where.status = filters.status;
    }

    if (filters.modulo && filters.modulo !== 'todos') {
      where.modulo = filters.modulo;
    }

    if (filters.search && filters.search.trim() !== '') {
      const term = filters.search.trim();
      where.OR = [
        { nome: { contains: term } },
        { descricao: { contains: term } },
        { modulo: { contains: term } },
      ];
    }

    const [total, data] = await Promise.all([
      this.prisma.funcionalidade.count({ where }),
      this.prisma.funcionalidade.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ modulo: 'asc' }, { nome: 'asc' }],
      }),
    ]);

    return new PaginatedResultDto(data, total, page, limit);
  }

  async findOne(id: string) {
    const item = await this.prisma.funcionalidade.findUnique({
      where: { id },
      include: {
        perfis: {
          include: { perfil: true },
        },
      },
    });

    if (!item) {
      throw new NotFoundException(`Funcionalidade com identificador "${id}" não foi encontrada.`);
    }

    return item;
  }

  async update(id: string, dto: UpdateFunctionalityDto) {
    await this.findOne(id);

    if (dto.nome) {
      const conflict = await this.prisma.funcionalidade.findFirst({
        where: {
          nome: { equals: dto.nome.trim() },
          NOT: { id },
        },
      });

      if (conflict) {
        throw new ConflictException('Já existe outra funcionalidade cadastrada com este nome.');
      }
    }

    return this.prisma.funcionalidade.update({
      where: { id },
      data: {
        ...(dto.nome && { nome: dto.nome.trim() }),
        ...(dto.descricao && { descricao: dto.descricao.trim() }),
        ...(dto.modulo && { modulo: dto.modulo.trim() }),
        ...(dto.status && { status: dto.status }),
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    // Remove referências de perfis associados
    await this.prisma.perfilFuncionalidade.deleteMany({
      where: { funcionalidadeId: id },
    });

    return this.prisma.funcionalidade.delete({
      where: { id },
    });
  }
}
