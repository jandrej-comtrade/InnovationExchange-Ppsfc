export declare enum AuditAction {
    CREATE = "CREATE",
    UPDATE = "UPDATE",
    DELETE = "DELETE",
    VIEW = "VIEW",
    LOGIN = "LOGIN",
    LOGOUT = "LOGOUT",
    UPLOAD = "UPLOAD",
    DOWNLOAD = "DOWNLOAD",
    SIGN = "SIGN",
    VERIFY = "VERIFY",
    REJECT = "REJECT",
    APPROVE = "APPROVE"
}
export declare enum AuditEntity {
    CLIENT = "CLIENT",
    CLIENT_PROFILE = "CLIENT_PROFILE",
    KYC_VERIFICATION = "KYC_VERIFICATION",
    DOCUMENT_UPLOAD = "DOCUMENT_UPLOAD",
    NEEDS_ANALYSIS = "NEEDS_ANALYSIS",
    GOAL = "GOAL",
    EMPLOYMENT = "EMPLOYMENT",
    INCOME = "INCOME",
    ASSET = "ASSET",
    LIABILITY = "LIABILITY",
    PROTECTION_POLICY = "PROTECTION_POLICY",
    PENSION_SCHEME = "PENSION_SCHEME",
    USER = "USER",
    SYSTEM = "SYSTEM"
}
export declare class AuditLog {
    id: string;
    userId: string;
    userRole: string;
    action: AuditAction;
    entityType: AuditEntity;
    entityId: string;
    fieldName: string;
    oldValue: string;
    newValue: string;
    ipAddress: string;
    userAgent: string;
    sessionId: string;
    context: any;
    isSuccessful: boolean;
    errorMessage: string;
    createdAt: Date;
}
