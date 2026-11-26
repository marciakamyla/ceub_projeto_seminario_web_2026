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
exports.ProfilesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const paginated_result_dto_1 = require("../common/dto/paginated-result.dto");
let ProfilesService = class ProfilesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const existing = await this.prisma.perfil.findFirst({
            where: { nome: { equals: dto.nome.trim() } },
        });
        if (existing) {
            throw new common_1.ConflictException('Já existe um perfil cadastrado com este nome.');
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
    async findAll(filters) {
        const page = Number(filters.page) || 1;
        const limit = Number(filters.limit) || 10;
        const skip = (page - 1) * limit;
        const where = {};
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
        return new paginated_result_dto_1.PaginatedResultDto(formatted, total, page, limit);
    }
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Perfil com identificador "${id}" não foi encontrado.`);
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
    async update(id, dto) {
        await this.findOne(id);
        if (dto.nome) {
            const conflict = await this.prisma.perfil.findFirst({
                where: {
                    nome: { equals: dto.nome.trim() },
                    NOT: { id },
                },
            });
            if (conflict) {
                throw new common_1.ConflictException('Já existe outro perfil cadastrado com este nome.');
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
    async remove(id) {
        const perfil = await this.findOne(id);
        if (perfil.usuariosCount > 0) {
            throw new common_1.ConflictException(`Não é possível excluir o perfil "${perfil.nome}" pois existem ${perfil.usuariosCount} usuário(s) vinculado(s) a ele.`);
        }
        await this.prisma.perfilFuncionalidade.deleteMany({
            where: { perfilId: id },
        });
        return this.prisma.perfil.delete({
            where: { id },
        });
    }
};
exports.ProfilesService = ProfilesService;
exports.ProfilesService = ProfilesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProfilesService);
//# sourceMappingURL=profiles.service.js.map