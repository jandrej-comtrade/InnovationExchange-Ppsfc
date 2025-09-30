import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { CreateClientSessionDto } from './dto/create-client-session.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<void>;
    refreshToken(refreshTokenDto: RefreshTokenDto): Promise<import("./auth.service").AuthResult>;
    createClientSession(createClientSessionDto: CreateClientSessionDto): Promise<{
        token: string;
    }>;
    getProfile(req: any): Promise<any>;
    validateToken(req: any): Promise<{
        valid: boolean;
        user: any;
    }>;
}
