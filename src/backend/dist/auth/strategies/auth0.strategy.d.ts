import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';
declare const Auth0Strategy_base: new (...args: any[]) => any;
export declare class Auth0Strategy extends Auth0Strategy_base {
    private readonly authService;
    private readonly configService;
    constructor(authService: AuthService, configService: ConfigService);
    validate(accessToken: string, refreshToken: string, extraParams: any, profile: any): Promise<any>;
}
export {};
