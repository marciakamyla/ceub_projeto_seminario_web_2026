import { PrismaService } from '../prisma/prisma.service';
import { CreateFunctionalityDto } from './dto/create-functionality.dto';
import { UpdateFunctionalityDto } from './dto/update-functionality.dto';
import { FilterFunctionalityDto } from './dto/filter-functionality.dto';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';
export declare class FunctionalitiesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateFunctionalityDto): Promise<{
        id: string;
        nome: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
        modulo: string;
    }>;
    findAll(filters: FilterFunctionalityDto): Promise<PaginatedResultDto<{
        id: string;
        nome: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
        modulo: string;
    }>>;
    findOne(id: string): Promise<{
        perfis: ({
            perfil: {
                id: string;
                nome: string;
                status: string;
                createdAt: Date;
                updatedAt: Date;
                descricao: string;
            };
        } & {
            perfilId: string;
            funcionalidadeId: string;
            assignedAt: Date;
        })[];
    } & {
        id: string;
        nome: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
        modulo: string;
    }>;
    update(id: string, dto: UpdateFunctionalityDto): Promise<{
        id: string;
        nome: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
        modulo: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        nome: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
        modulo: string;
    }>;
}
