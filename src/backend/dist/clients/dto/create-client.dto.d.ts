import { ClientType } from '../../database/entities/client.entity';
export declare class CreateClientDto {
    clientType: ClientType;
    primaryEmail: string;
    secondaryEmail?: string;
    crmId?: string;
}
