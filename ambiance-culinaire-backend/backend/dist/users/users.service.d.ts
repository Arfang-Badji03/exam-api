import { DeepPartial } from 'typeorm';
import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { User } from './user.entity';
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: Repository<User>);
    findAll(): Promise<Partial<User>[]>;
    findById(id: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    createUser(payload: DeepPartial<User>): Promise<User>;
    updateRole(id: string, role: Role): Promise<Partial<User>>;
    sanitize(user: User): Partial<User>;
}
