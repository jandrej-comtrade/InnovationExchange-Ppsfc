import { ClientStatus } from '../../database/entities/client.entity';
export declare class UpdateClientDto {
    status?: ClientStatus;
    primaryEmail?: string;
    secondaryEmail?: string;
    crmId?: string;
}
