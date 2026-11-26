import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
export declare class FilterUserDto extends PaginationQueryDto {
    search?: string;
    status?: string;
    perfilId?: string;
}
