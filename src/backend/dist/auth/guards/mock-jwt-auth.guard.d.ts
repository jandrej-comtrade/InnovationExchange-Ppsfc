import { ExecutionContext } from '@nestjs/common';
declare const MockJwtAuthGuard_base: import("@nestjs/passport").Type<import("@nestjs/passport").IAuthGuard>;
export declare class MockJwtAuthGuard extends MockJwtAuthGuard_base {
    canActivate(context: ExecutionContext): boolean;
}
export {};
