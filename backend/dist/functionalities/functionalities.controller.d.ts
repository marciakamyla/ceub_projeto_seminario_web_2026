import { FunctionalitiesService } from './functionalities.service';
import { CreateFunctionalityDto } from './dto/create-functionality.dto';
import { UpdateFunctionalityDto } from './dto/update-functionality.dto';
import { FilterFunctionalityDto } from './dto/filter-functionality.dto';
export declare class FunctionalitiesController {
    private readonly functionalitiesService;
    constructor(functionalitiesService: FunctionalitiesService);
    create(createDto: CreateFunctionalityDto): Promise<{
        id: string;
        nome: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
        modulo: string;
    }>;
    findAll(filters: FilterFunctionalityDto): Promise<import("../common/dto/paginated-result.dto").PaginatedResultDto<{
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
    update(id: string, updateDto: UpdateFunctionalityDto): Promise<{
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
