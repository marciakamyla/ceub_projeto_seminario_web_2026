import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { FilterProfileDto } from './dto/filter-profile.dto';
export declare class ProfilesController {
    private readonly profilesService;
    constructor(profilesService: ProfilesService);
    create(createDto: CreateProfileDto): Promise<{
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
    findAll(filters: FilterProfileDto): Promise<import("../common/dto/paginated-result.dto").PaginatedResultDto<{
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
    update(id: string, updateDto: UpdateProfileDto): Promise<{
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
