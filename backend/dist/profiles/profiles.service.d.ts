import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { FilterProfileDto } from './dto/filter-profile.dto';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';
export declare class ProfilesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateProfileDto): Promise<{
        id: string;
        nome: string;
        descricao: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        usuariosCount: number;
        funcionalidades: {
            id: string;
            nome: string;
            status: string;
            createdAt: Date;
            updatedAt: Date;
            descricao: string;
            modulo: string;
        }[];
        permissoesIds: string[];
    }>;
    findAll(filters: FilterProfileDto): Promise<PaginatedResultDto<{
        id: string;
        nome: string;
        descricao: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        usuariosCount: number;
        funcionalidades: {
            id: string;
            nome: string;
            status: string;
            createdAt: Date;
            updatedAt: Date;
            descricao: string;
            modulo: string;
        }[];
        permissoesIds: string[];
    }>>;
    findOne(id: string): Promise<{
        id: string;
        nome: string;
        descricao: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        usuariosCount: number;
        funcionalidades: {
            id: string;
            nome: string;
            status: string;
            createdAt: Date;
            updatedAt: Date;
            descricao: string;
            modulo: string;
        }[];
        permissoesIds: string[];
    }>;
    update(id: string, dto: UpdateProfileDto): Promise<{
        id: string;
        nome: string;
        descricao: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        usuariosCount: number;
        funcionalidades: {
            id: string;
            nome: string;
            status: string;
            createdAt: Date;
            updatedAt: Date;
            descricao: string;
            modulo: string;
        }[];
        permissoesIds: string[];
    }>;
    remove(id: string): Promise<{
        id: string;
        nome: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
    }>;
}
