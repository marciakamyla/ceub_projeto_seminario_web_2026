import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FilterUserDto } from './dto/filter-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createDto: CreateUserDto): Promise<any>;
    findAll(filters: FilterUserDto): Promise<import("../common/dto/paginated-result.dto").PaginatedResultDto<any>>;
    findOne(id: string): Promise<any>;
    update(id: string, updateDto: UpdateUserDto): Promise<any>;
    remove(id: string): Promise<any>;
}
