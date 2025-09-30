import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NeedsAnalysis } from '../database/entities/needs-analysis.entity';

@Injectable()
export class AnalysisService {
  constructor(
    @InjectRepository(NeedsAnalysis)
    private readonly analysisRepository: Repository<NeedsAnalysis>,
  ) {}

  async findAll(): Promise<NeedsAnalysis[]> {
    return this.analysisRepository.find();
  }

  async findOne(id: string): Promise<NeedsAnalysis> {
    return this.analysisRepository.findOne({ where: { id } });
  }
}





