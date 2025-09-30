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
exports.ClientsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const client_entity_1 = require("../database/entities/client.entity");
const client_profile_entity_1 = require("../database/entities/client-profile.entity");
let ClientsService = class ClientsService {
    constructor(clientRepository, clientProfileRepository) {
        this.clientRepository = clientRepository;
        this.clientProfileRepository = clientProfileRepository;
    }
    async create(createClientDto, createdBy) {
        const client = this.clientRepository.create({
            ...createClientDto,
            createdBy,
            status: client_entity_1.ClientStatus.DRAFT,
        });
        return this.clientRepository.save(client);
    }
    async findAll(createdBy) {
        try {
            const whereCondition = createdBy ? { createdBy } : {};
            return await this.clientRepository.find({
                where: whereCondition,
                order: { createdAt: 'DESC' }
            });
        }
        catch (error) {
            console.error('Error fetching clients:', error);
            return [];
        }
    }
    async findOne(id) {
        const client = await this.clientRepository.findOne({
            where: { id },
            relations: [
                'profiles',
                'kycVerification',
                'documents',
                'needsAnalyses',
                'goals',
                'employments',
                'incomes',
                'assets',
                'liabilities',
                'protectionPolicies',
                'pensionSchemes',
            ],
        });
        if (!client) {
            throw new common_1.NotFoundException(`Client with ID ${id} not found`);
        }
        return client;
    }
    async update(id, updateClientDto) {
        const client = await this.findOne(id);
        Object.assign(client, updateClientDto);
        client.lastActivity = new Date();
        return this.clientRepository.save(client);
    }
    async remove(id) {
        const client = await this.findOne(id);
        await this.clientRepository.remove(client);
    }
    async createProfile(clientId, createProfileDto) {
        const client = await this.findOne(clientId);
        const profile = this.clientProfileRepository.create({
            ...createProfileDto,
            clientId,
        });
        return this.clientProfileRepository.save(profile);
    }
    async updateProfile(clientId, profileId, updateProfileDto) {
        const profile = await this.clientProfileRepository.findOne({
            where: { id: profileId, clientId },
        });
        if (!profile) {
            throw new common_1.NotFoundException(`Profile with ID ${profileId} not found for client ${clientId}`);
        }
        Object.assign(profile, updateProfileDto);
        return this.clientProfileRepository.save(profile);
    }
    async getClientBySessionToken(token) {
        const clientId = this.extractClientIdFromToken(token);
        return this.findOne(clientId);
    }
    async updateClientStatus(id, status) {
        const client = await this.findOne(id);
        client.status = status;
        return this.clientRepository.save(client);
    }
    async extendSession(id) {
        const client = await this.findOne(id);
        client.lastActivity = new Date();
        client.sessionExpiry = new Date(Date.now() + 30 * 60 * 1000);
        return this.clientRepository.save(client);
    }
    async getClientStats() {
        const total = await this.clientRepository.count();
        const byStatus = await this.clientRepository
            .createQueryBuilder('client')
            .select('client.status', 'status')
            .addSelect('COUNT(*)', 'count')
            .groupBy('client.status')
            .getRawMany();
        const byType = await this.clientRepository
            .createQueryBuilder('client')
            .select('client.clientType', 'type')
            .addSelect('COUNT(*)', 'count')
            .groupBy('client.clientType')
            .getRawMany();
        return {
            total,
            byStatus: byStatus.reduce((acc, item) => {
                acc[item.status] = parseInt(item.count);
                return acc;
            }, {}),
            byType: byType.reduce((acc, item) => {
                acc[item.type] = parseInt(item.count);
                return acc;
            }, {}),
        };
    }
    extractClientIdFromToken(token) {
        try {
            const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
            return payload.sub;
        }
        catch (error) {
            throw new common_1.BadRequestException('Invalid session token');
        }
    }
};
exports.ClientsService = ClientsService;
exports.ClientsService = ClientsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(client_entity_1.Client)),
    __param(1, (0, typeorm_1.InjectRepository)(client_profile_entity_1.ClientProfile)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ClientsService);
//# sourceMappingURL=clients.service.js.map