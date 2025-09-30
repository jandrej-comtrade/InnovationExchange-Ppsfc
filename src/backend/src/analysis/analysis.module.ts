import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisController } from './analysis.controller';
import { AnalysisService } from './analysis.service';
import { NeedsAnalysis } from '../database/entities/needs-analysis.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NeedsAnalysis])],
  controllers: [AnalysisController],
  providers: [AnalysisService],
  exports: [AnalysisService],
})
export class AnalysisModule {}





