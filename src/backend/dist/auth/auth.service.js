"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const auth0_service_1 = require("./auth0.service");
let AuthService = class AuthService {
    constructor(jwtService, configService, auth0Service) {
        this.jwtService = jwtService;
        this.configService = configService;
        this.auth0Service = auth0Service;
    }
    async validateUser(email, password) {
        throw new common_1.UnauthorizedException('Use Auth0 for authentication');
    }
    async login(user) {
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };
        const access_token = this.jwtService.sign(payload);
        const refresh_token = this.jwtService.sign(payload, {
            expiresIn: this.configService.get('REFRESH_TOKEN_EXPIRES_IN', '7d'),
        });
        return {
            access_token,
            refresh_token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                name: user.name,
            },
        };
    }
    async validateJwtPayload(payload) {
        return {
            id: payload.sub,
            email: payload.email,
            role: payload.role,
        };
    }
    async refreshToken(refreshToken) {
        try {
            const payload = this.jwtService.verify(refreshToken);
            const user = await this.validateJwtPayload(payload);
            return this.login(user);
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    async validateAuth0Token(token) {
        try {
            return await this.auth0Service.verifyToken(token);
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid Auth0 token');
        }
    }
    async createClientSessionToken(clientId, email) {
        const payload = {
            sub: clientId,
            email,
            role: 'client',
            type: 'client_session',
        };
        return this.jwtService.sign(payload, {
            expiresIn: '15m',
        });
    }
    async validateClientSessionToken(token) {
        try {
            const payload = this.jwtService.verify(token);
            if (payload.type !== 'client_session') {
                throw new common_1.UnauthorizedException('Invalid token type');
            }
            return payload;
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid client session token');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        auth0_service_1.Auth0Service])
], AuthService);
//# sourceMappingURL=auth.service.js.map