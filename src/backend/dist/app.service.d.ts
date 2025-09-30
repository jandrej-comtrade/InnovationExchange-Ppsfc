export declare class AppService {
    getAppInfo(): {
        name: string;
        version: string;
        description: string;
        environment: string;
        timestamp: string;
        features: string[];
    };
    getVersion(): {
        version: string;
        build: string;
        commit: string;
        timestamp: string;
    };
}
