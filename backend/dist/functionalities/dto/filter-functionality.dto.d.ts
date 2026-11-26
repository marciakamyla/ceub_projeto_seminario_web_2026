import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
export declare class FilterFunctionalityDto extends PaginationQueryDto {
    search?: string;
    status?: string;
    modulo?: string;
}
