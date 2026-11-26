export declare class PaginatedResultDto<T> {
    data: T[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    constructor(data: T[], total: number, page: number, limit: number);
}
