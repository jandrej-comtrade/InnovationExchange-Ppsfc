import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client, ClientStatus, ClientType } from '../database/entities/client.entity';
import { ClientProfile } from '../database/entities/client-profile.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { CreateClientProfileDto } from './dto/create-client-profile.dto';
import { UpdateClientProfileDto } from './dto/update-client-profile.dto';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
    @InjectRepository(ClientProfile)
    private readonly clientProfileRepository: Repository<ClientProfile>,
  ) {}

  async create(createClientDto: CreateClientDto, createdBy: string): Promise<Client> {
    const client = this.clientRepository.create({
      ...createClientDto,
      createdBy,
      status: ClientStatus.DRAFT,
    });

    return this.clientRepository.save(client);
  }

  async findAll(createdBy?: string): Promise<Client[]> {
    try {
      // Use simple repository find method instead of query builder
      const whereCondition = createdBy ? { createdBy } : {};
      return await this.clientRepository.find({
        where: whereCondition,
        order: { createdAt: 'DESC' }
      });
    } catch (error) {
      console.error('Error fetching clients:', error);
      return [];
    }
  }

  async findOne(id: string): Promise<Client> {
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
      throw new NotFoundException(`Client with ID ${id} not found`);
    }

    return client;
  }

  async update(id: string, updateClientDto: UpdateClientDto): Promise<Client> {
    const client = await this.findOne(id);
    
    Object.assign(client, updateClientDto);
    client.lastActivity = new Date();
    
    return this.clientRepository.save(client);
  }

  async remove(id: string): Promise<void> {
    const client = await this.findOne(id);
    await this.clientRepository.remove(client);
  }

  async createProfile(clientId: string, createProfileDto: CreateClientProfileDto): Promise<ClientProfile> {
    const client = await this.findOne(clientId);
    
    const profile = this.clientProfileRepository.create({
      ...createProfileDto,
      clientId,
    });

    return this.clientProfileRepository.save(profile);
  }

  async updateProfile(clientId: string, profileId: string, updateProfileDto: UpdateClientProfileDto): Promise<ClientProfile> {
    const profile = await this.clientProfileRepository.findOne({
      where: { id: profileId, clientId },
    });

    if (!profile) {
      throw new NotFoundException(`Profile with ID ${profileId} not found for client ${clientId}`);
    }

    Object.assign(profile, updateProfileDto);
    return this.clientProfileRepository.save(profile);
  }

  async getClientBySessionToken(token: string): Promise<Client> {
    // This would typically validate the session token
    // For now, we'll extract client ID from token
    const clientId = this.extractClientIdFromToken(token);
    return this.findOne(clientId);
  }

  async updateClientStatus(id: string, status: ClientStatus): Promise<Client> {
    const client = await this.findOne(id);
    client.status = status;
    return this.clientRepository.save(client);
  }

  async extendSession(id: string): Promise<Client> {
    const client = await this.findOne(id);
    client.lastActivity = new Date();
    client.sessionExpiry = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
    return this.clientRepository.save(client);
  }

  async getClientStats(): Promise<any> {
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

  private extractClientIdFromToken(token: string): string {
    // This is a simplified implementation
    // In production, you would properly decode and validate the JWT token
    try {
      const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
      return payload.sub;
    } catch (error) {
      throw new BadRequestException('Invalid session token');
    }
  }
}

