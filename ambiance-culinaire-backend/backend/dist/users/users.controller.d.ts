import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<Partial<import("./user.entity").User>[]>;
    updateRole(id: string, dto: UpdateUserRoleDto): Promise<Partial<import("./user.entity").User>>;
}
