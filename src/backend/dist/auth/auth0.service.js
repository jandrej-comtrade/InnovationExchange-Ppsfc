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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Auth0Service = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
let Auth0Service = class Auth0Service {
    constructor(configService) {
        this.configService = configService;
        this.domain = this.configService.get('AUTH0_DOMAIN');
        this.clientId = this.configService.get('AUTH0_CLIENT_ID');
        this.clientSecret = this.configService.get('AUTH0_CLIENT_SECRET');
        this.audience = this.configService.get('AUTH0_AUDIENCE');
    }
    async verifyToken(token) {
        try {
            const response = await axios_1.default.get(`https://${this.domain}/userinfo`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const user = response.data;
            const role = user.app_metadata?.roles?.[0] || 'client';
            return {
                sub: user.sub,
                email: user.email,
                name: user.name,
                role,
                email_verified: user.email_verified,
                app_metadata: user.app_metadata,
            };
        }
        catch (error) {
            throw new common_1.HttpException('Invalid or expired token', common_1.HttpStatus.UNAUTHORIZED);
        }
    }
    async getManagementToken() {
        try {
            const response = await axios_1.default.post(`https://${this.domain}/oauth/token`, {
                client_id: this.clientId,
                client_secret: this.clientSecret,
                audience: `https://${this.domain}/api/v2/`,
                grant_type: 'client_credentials',
            });
            return response.data.access_token;
        }
        catch (error) {
            throw new common_1.HttpException('Failed to get management token', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getUserRoles(userId) {
        try {
            const managementToken = await this.getManagementToken();
            const response = await axios_1.default.get(`https://${this.domain}/api/v2/users/${userId}/roles`, {
                headers: {
                    Authorization: `Bearer ${managementToken}`,
                },
            });
            return response.data.map((role) => role.name);
        }
        catch (error) {
            return [];
        }
    }
    async assignRoleToUser(userId, roleId) {
        try {
            const managementToken = await this.getManagementToken();
            await axios_1.default.post(`https://${this.domain}/api/v2/users/${userId}/roles`, {
                roles: [roleId],
            }, {
                headers: {
                    Authorization: `Bearer ${managementToken}`,
                    'Content-Type': 'application/json',
                },
            });
        }
        catch (error) {
            throw new common_1.HttpException('Failed to assign role to user', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async createUser(userData) {
        try {
            const managementToken = await this.getManagementToken();
            const response = await axios_1.default.post(`https://${this.domain}/api/v2/users`, {
                connection: 'Username-Password-Authentication',
                email: userData.email,
                password: userData.password,
                name: userData.name,
                app_metadata: {
                    roles: [userData.role],
                },
            }, {
                headers: {
                    Authorization: `Bearer ${managementToken}`,
                    'Content-Type': 'application/json',
                },
            });
            return {
                sub: response.data.user_id,
                email: response.data.email,
                name: response.data.name,
                role: userData.role,
                email_verified: response.data.email_verified,
                app_metadata: response.data.app_metadata,
            };
        }
        catch (error) {
            throw new common_1.HttpException('Failed to create user', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.Auth0Service = Auth0Service;
exports.Auth0Service = Auth0Service = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], Auth0Service);
//# sourceMappingURL=auth0.service.js.map