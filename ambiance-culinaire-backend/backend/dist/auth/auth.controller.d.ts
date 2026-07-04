import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        user?: Partial<import("../users/user.entity").User>;
        message: string;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: Partial<import("../users/user.entity").User>;
    }>;
    me(user: unknown): unknown;
}
