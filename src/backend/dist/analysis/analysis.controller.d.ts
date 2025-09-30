import { AnalysisService } from './analysis.service';
export declare class AnalysisController {
    private readonly analysisService;
    constructor(analysisService: AnalysisService);
    findAll(): Promise<import("../database/entities/needs-analysis.entity").NeedsAnalysis[]>;
    findOne(id: string): Promise<import("../database/entities/needs-analysis.entity").NeedsAnalysis>;
}
