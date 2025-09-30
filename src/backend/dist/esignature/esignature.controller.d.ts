import { EsignatureService } from './esignature.service';
export declare class EsignatureController {
    private readonly esignatureService;
    constructor(esignatureService: EsignatureService);
    initiateSignature(clientId: string): Promise<string>;
}
