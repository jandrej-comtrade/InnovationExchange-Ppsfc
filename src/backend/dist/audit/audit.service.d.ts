import { Repository } from 'typeorm';
import { AuditLog } from '../database/entities/audit-log.entity';
export declare class AuditService {
    private readonly auditRepository;
    constructor(auditRepository: Repository<AuditLog>);
    findAll(): Promise<AuditLog[]>;
    findOne(id: string): Promise<AuditLog>;
}
