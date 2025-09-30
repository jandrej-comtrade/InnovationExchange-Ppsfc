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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const clients_service_1 = require("./clients.service");
const create_client_dto_1 = require("./dto/create-client.dto");
const update_client_dto_1 = require("./dto/update-client.dto");
const create_client_profile_dto_1 = require("./dto/create-client-profile.dto");
const update_client_profile_dto_1 = require("./dto/update-client-profile.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const mock_jwt_auth_guard_1 = require("../auth/guards/mock-jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
let ClientsController = class ClientsController {
    constructor(clientsService) {
        this.clientsService = clientsService;
    }
    async create(createClientDto, req) {
        return this.clientsService.create(createClientDto, req.user.id);
    }
    async findAll(req, createdBy) {
        return this.clientsService.findAll(createdBy || req.user.id);
    }
    async getStats() {
        return this.clientsService.getClientStats();
    }
    async findOne(id, req) {
        const client = await this.clientsService.findOne(id);
        if (req.user.role === 'admin' ||
            req.user.role === 'advisor' && client.createdBy === req.user.id ||
            req.user.role === 'client' && client.id === req.user.sub) {
            return client;
        }
        throw new Error('Access denied');
    }
    async update(id, updateClientDto, req) {
        const client = await this.clientsService.findOne(id);
        if (req.user.role !== 'admin' &&
            req.user.role !== 'advisor' &&
            client.createdBy !== req.user.id) {
            throw new Error('Access denied');
        }
        return this.clientsService.update(id, updateClientDto);
    }
    async remove(id) {
        return this.clientsService.remove(id);
    }
    async createProfile(id, createProfileDto, req) {
        const client = await this.clientsService.findOne(id);
        if (req.user.role !== 'admin' &&
            req.user.role !== 'advisor' &&
            client.createdBy !== req.user.id) {
            throw new Error('Access denied');
        }
        return this.clientsService.createProfile(id, createProfileDto);
    }
    async updateProfile(id, profileId, updateProfileDto, req) {
        const client = await this.clientsService.findOne(id);
        if (req.user.role !== 'admin' &&
            req.user.role !== 'advisor' &&
            client.createdBy !== req.user.id) {
            throw new Error('Access denied');
        }
        return this.clientsService.updateProfile(id, profileId, updateProfileDto);
    }
    async extendSession(id, req) {
        const client = await this.clientsService.findOne(id);
        if (req.user.role !== 'admin' &&
            req.user.role !== 'advisor' &&
            client.createdBy !== req.user.id) {
            throw new Error('Access denied');
        }
        return this.clientsService.extendSession(id);
    }
};
exports.ClientsController = ClientsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(mock_jwt_auth_guard_1.MockJwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('advisor', 'admin'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new client session' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Client session created successfully' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid request data' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_client_dto_1.CreateClientDto, Object]),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(mock_jwt_auth_guard_1.MockJwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('advisor', 'admin'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all clients' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Clients retrieved successfully' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('createdBy')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    (0, swagger_1.ApiOperation)({ summary: 'Get client statistics' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Client statistics retrieved' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Get client by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Client retrieved successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Client not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Update client' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Client updated successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Client not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_client_dto_1.UpdateClientDto, Object]),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete client' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Client deleted successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Client not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/profiles'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Create client profile' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Client profile created successfully' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid request data' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_client_profile_dto_1.CreateClientProfileDto, Object]),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "createProfile", null);
__decorate([
    (0, common_1.Patch)(':id/profiles/:profileId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Update client profile' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Client profile updated successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Client profile not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('profileId')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_client_profile_dto_1.UpdateClientProfileDto, Object]),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "updateProfile", null);
__decorate([
    (0, common_1.Post)(':id/extend-session'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Extend client session' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Session extended successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Client not found' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ClientsController.prototype, "extendSession", null);
exports.ClientsController = ClientsController = __decorate([
    (0, swagger_1.ApiTags)('Clients'),
    (0, common_1.Controller)('clients'),
    __metadata("design:paramtypes", [clients_service_1.ClientsService])
], ClientsController);
//# sourceMappingURL=clients.controller.js.map