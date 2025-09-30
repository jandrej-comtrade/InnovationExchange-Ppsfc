import { Strategy } from 'passport-jwt';
declare const MockJwtStrategy_base: new (...args: any[]) => Strategy;
export declare class MockJwtStrategy extends MockJwtStrategy_base {
    constructor();
    validate(payload: any): Promise<{
        id: string;
        email: string;
        role: string;
        sub: string;
    }>;
}
export {};
