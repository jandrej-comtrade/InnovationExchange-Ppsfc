import { Repository } from 'typeorm';
import { NeedsAnalysis } from '../database/entities/needs-analysis.entity';
export declare class AnalysisService {
    private readonly analysisRepository;
    constructor(analysisRepository: Repository<NeedsAnalysis>);
    findAll(): Promise<NeedsAnalysis[]>;
    findOne(id: string): Promise<NeedsAnalysis>;
}
