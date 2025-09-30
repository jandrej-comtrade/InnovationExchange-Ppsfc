import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Auth0Service } from './auth0.service';
export interface JwtPayload {
    sub: string;
    email: string;
    role: string;
    iat?: number;
    exp?: number;
}
export interface AuthResult {
    access_token: string;
    refresh_token?: string;
    user: {
        id: string;
        email: string;
        role: string;
        name: string;
    };
}
export declare class AuthService {
    private readonly jwtService;
    private readonly configService;
    private readonly auth0Service;
    constructor(jwtService: JwtService, configService: ConfigService, auth0Service: Auth0Service);
    validateUser(email: string, password: string): Promise<any>;
    login(user: any): Promise<AuthResult>;
    validateJwtPayload(payload: JwtPayload): Promise<any>;
    refreshToken(refreshToken: string): Promise<AuthResult>;
    validateAuth0Token(token: string): Promise<any>;
    createClientSessionToken(clientId: string, email: string): Promise<string>;
    validateClientSessionToken(token: string): Promise<any>;
}
