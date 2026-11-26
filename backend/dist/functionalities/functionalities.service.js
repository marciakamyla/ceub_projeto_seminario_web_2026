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
exports.FunctionalitiesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const paginated_result_dto_1 = require("../common/dto/paginated-result.dto");
let FunctionalitiesService = class FunctionalitiesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const existing = await this.prisma.funcionalidade.findFirst({
            where: { nome: { equals: dto.nome.trim() } },
        });
        if (existing) {
            throw new common_1.ConflictException('Já existe uma funcionalidade cadastrada com este nome.');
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
    async findAll(filters) {
        const page = Number(filters.page) || 1;
        const limit = Number(filters.limit) || 10;
        const skip = (page - 1) * limit;
        const where = {};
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
        return new paginated_result_dto_1.PaginatedResultDto(data, total, page, limit);
    }
    async findOne(id) {
        const item = await this.prisma.funcionalidade.findUnique({
            where: { id },
            include: {
                perfis: {
                    include: { perfil: true },
                },
            },
        });
        if (!item) {
            throw new common_1.NotFoundException(`Funcionalidade com identificador "${id}" não foi encontrada.`);
        }
        return item;
    }
    async update(id, dto) {
        await this.findOne(id);
        if (dto.nome) {
            const conflict = await this.prisma.funcionalidade.findFirst({
                where: {
                    nome: { equals: dto.nome.trim() },
                    NOT: { id },
                },
            });
            if (conflict) {
                throw new common_1.ConflictException('Já existe outra funcionalidade cadastrada com este nome.');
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
    async remove(id) {
        await this.findOne(id);
        await this.prisma.perfilFuncionalidade.deleteMany({
            where: { funcionalidadeId: id },
        });
        return this.prisma.funcionalidade.delete({
            where: { id },
        });
    }
};
exports.FunctionalitiesService = FunctionalitiesService;
exports.FunctionalitiesService = FunctionalitiesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FunctionalitiesService);
//# sourceMappingURL=functionalities.service.js.map