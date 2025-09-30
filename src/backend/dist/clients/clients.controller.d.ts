import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { CreateClientProfileDto } from './dto/create-client-profile.dto';
import { UpdateClientProfileDto } from './dto/update-client-profile.dto';
export declare class ClientsController {
    private readonly clientsService;
    constructor(clientsService: ClientsService);
    create(createClientDto: CreateClientDto, req: any): Promise<import("../database/entities/client.entity").Client>;
    findAll(req: any, createdBy?: string): Promise<import("../database/entities/client.entity").Client[]>;
    getStats(): Promise<any>;
    findOne(id: string, req: any): Promise<import("../database/entities/client.entity").Client>;
    update(id: string, updateClientDto: UpdateClientDto, req: any): Promise<import("../database/entities/client.entity").Client>;
    remove(id: string): Promise<void>;
    createProfile(id: string, createProfileDto: CreateClientProfileDto, req: any): Promise<import("../database/entities/client-profile.entity").ClientProfile>;
    updateProfile(id: string, profileId: string, updateProfileDto: UpdateClientProfileDto, req: any): Promise<import("../database/entities/client-profile.entity").ClientProfile>;
    extendSession(id: string, req: any): Promise<import("../database/entities/client.entity").Client>;
}
