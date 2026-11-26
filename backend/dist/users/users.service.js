"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcrypt");
const prisma_service_1 = require("../prisma/prisma.service");
const paginated_result_dto_1 = require("../common/dto/paginated-result.dto");
let UsersService = class UsersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const existing = await this.prisma.usuario.findUnique({
            where: { email: dto.email.toLowerCase().trim() },
        });
        if (existing) {
            throw new common_1.ConflictException('Já existe um usuário cadastrado com este e-mail.');
        }
        const perfil = await this.prisma.perfil.findUnique({
            where: { id: dto.perfilId },
        });
        if (!perfil) {
            throw new common_1.BadRequestException('O perfil informado não existe no sistema.');
        }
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
    async findAll(filters) {
        const page = Number(filters.page) || 1;
        const limit = Number(filters.limit) || 10;
        const skip = (page - 1) * limit;
        const where = {};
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
        return new paginated_result_dto_1.PaginatedResultDto(sanitized, total, page, limit);
    }
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Usuário com identificador "${id}" não foi encontrado.`);
        }
        return this.sanitizeUser(user);
    }
    async update(id, dto) {
        await this.findOne(id);
        if (dto.email) {
            const conflict = await this.prisma.usuario.findFirst({
                where: {
                    email: dto.email.toLowerCase().trim(),
                    NOT: { id },
                },
            });
            if (conflict) {
                throw new common_1.ConflictException('Já existe outro usuário cadastrado com este e-mail.');
            }
        }
        if (dto.perfilId) {
            const perfil = await this.prisma.perfil.findUnique({
                where: { id: dto.perfilId },
            });
            if (!perfil) {
                throw new common_1.BadRequestException('O perfil informado não existe no sistema.');
            }
        }
        const dataToUpdate = {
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
    async remove(id) {
        await this.findOne(id);
        const deleted = await this.prisma.usuario.delete({
            where: { id },
            include: { perfil: true },
        });
        return this.sanitizeUser(deleted);
    }
    sanitizeUser(user) {
        const { senha, ...rest } = user;
        return rest;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map