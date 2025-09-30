import { AuditService } from './audit.service';
export declare class AuditController {
    private readonly auditService;
    constructor(auditService: AuditService);
    findAll(): Promise<import("../database/entities/audit-log.entity").AuditLog[]>;
    findOne(id: string): Promise<import("../database/entities/audit-log.entity").AuditLog>;
}
