import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FilterUserDto } from './dto/filter-user.dto';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    // 1. Validar unicidade do e-mail
    const existing = await this.prisma.usuario.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
    });

    if (existing) {
      throw new ConflictException('Já existe um usuário cadastrado com este e-mail.');
    }

    // 2. Validar existência do perfil
    const perfil = await this.prisma.perfil.findUnique({
      where: { id: dto.perfilId },
    });

    if (!perfil) {
      throw new BadRequestException('O perfil informado não existe no sistema.');
    }

    // 3. Hash seguro da senha
    const plainPassword = dto.senha || '123456';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);

    const user = await this.prisma.usuario.create({
      data: {
        nome: dto.nome.trim(),
        email: dto.email.toLowerCase().trim(),
        telefone: dto.telefone.trim(),
        perfilId: dto.perfilId,
        status: dto.status || 'ativo',
        senha: hashedPassword,
      },
      include: {
        perfil: true,
      },
    });

    return this.sanitizeUser(user);
  }

  async findAll(filters: FilterUserDto) {
    const page = Number(filters.page) || 1;
    const limit = Number(filters.limit) || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filters.status && filters.status !== 'todos') {
      where.status = filters.status;
    }

    if (filters.perfilId && filters.perfilId !== 'todos') {
      where.perfilId = filters.perfilId;
    }

    if (filters.search && filters.search.trim() !== '') {
      const term = filters.search.trim();
      where.OR = [
        { nome: { contains: term } },
        { email: { contains: term } },
        { telefone: { contains: term } },
      ];
    }

    const [total, users] = await Promise.all([
      this.prisma.usuario.count({ where }),
      this.prisma.usuario.findMany({
        where,
        skip,
        take: limit,
        orderBy: { nome: 'asc' },
        include: {
          perfil: true,
        },
      }),
    ]);

    const sanitized = users.map((u) => this.sanitizeUser(u));
    return new PaginatedResultDto(sanitized, total, page, limit);
  }

  async findOne(id: string) {
    const user = await this.prisma.usuario.findUnique({
      where: { id },
      include: {
        perfil: {
          include: {
            funcionalidades: {
              include: { funcionalidade: true },
            },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException(`Usuário com identificador "${id}" não foi encontrado.`);
    }

    return this.sanitizeUser(user);
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.findOne(id);

    // Validação de e-mail duplicado
    if (dto.email) {
      const conflict = await this.prisma.usuario.findFirst({
        where: {
          email: dto.email.toLowerCase().trim(),
          NOT: { id },
        },
      });

      if (conflict) {
        throw new ConflictException('Já existe outro usuário cadastrado com este e-mail.');
      }
    }

    // Validação de perfil
    if (dto.perfilId) {
      const perfil = await this.prisma.perfil.findUnique({
        where: { id: dto.perfilId },
      });

      if (!perfil) {
        throw new BadRequestException('O perfil informado não existe no sistema.');
      }
    }

    const dataToUpdate: any = {
      ...(dto.nome && { nome: dto.nome.trim() }),
      ...(dto.email && { email: dto.email.toLowerCase().trim() }),
      ...(dto.telefone && { telefone: dto.telefone.trim() }),
      ...(dto.perfilId && { perfilId: dto.perfilId }),
      ...(dto.status && { status: dto.status }),
    };

    if (dto.senha && dto.senha.trim() !== '') {
      const salt = await bcrypt.genSalt(10);
      dataToUpdate.senha = await bcrypt.hash(dto.senha, salt);
    }

    const updated = await this.prisma.usuario.update({
      where: { id },
      data: dataToUpdate,
      include: {
        perfil: true,
      },
    });

    return this.sanitizeUser(updated);
  }

  async remove(id: string) {
    await this.findOne(id);

    const deleted = await this.prisma.usuario.delete({
      where: { id },
      include: { perfil: true },
    });

    return this.sanitizeUser(deleted);
  }

  private sanitizeUser(user: any) {
    const { senha, ...rest } = user;
    return rest;
  }
}
