import { Repository } from 'typeorm';
import { Client, ClientStatus } from '../database/entities/client.entity';
import { ClientProfile } from '../database/entities/client-profile.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { CreateClientProfileDto } from './dto/create-client-profile.dto';
import { UpdateClientProfileDto } from './dto/update-client-profile.dto';
export declare class ClientsService {
    private readonly clientRepository;
    private readonly clientProfileRepository;
    constructor(clientRepository: Repository<Client>, clientProfileRepository: Repository<ClientProfile>);
    create(createClientDto: CreateClientDto, createdBy: string): Promise<Client>;
    findAll(createdBy?: string): Promise<Client[]>;
    findOne(id: string): Promise<Client>;
    update(id: string, updateClientDto: UpdateClientDto): Promise<Client>;
    remove(id: string): Promise<void>;
    createProfile(clientId: string, createProfileDto: CreateClientProfileDto): Promise<ClientProfile>;
    updateProfile(clientId: string, profileId: string, updateProfileDto: UpdateClientProfileDto): Promise<ClientProfile>;
    getClientBySessionToken(token: string): Promise<Client>;
    updateClientStatus(id: string, status: ClientStatus): Promise<Client>;
    extendSession(id: string): Promise<Client>;
    getClientStats(): Promise<any>;
    private extractClientIdFromToken;
}
