import { ConfigService } from '@nestjs/config';
export interface Auth0User {
    sub: string;
    email: string;
    name: string;
    role: string;
    email_verified: boolean;
    app_metadata?: {
        roles?: string[];
    };
}
export declare class Auth0Service {
    private readonly configService;
    private readonly domain;
    private readonly clientId;
    private readonly clientSecret;
    private readonly audience;
    constructor(configService: ConfigService);
    verifyToken(token: string): Promise<Auth0User>;
    getManagementToken(): Promise<string>;
    getUserRoles(userId: string): Promise<string[]>;
    assignRoleToUser(userId: string, roleId: string): Promise<void>;
    createUser(userData: {
        email: string;
        password: string;
        name: string;
        role: string;
    }): Promise<Auth0User>;
}
