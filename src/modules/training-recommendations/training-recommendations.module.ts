import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TrainingRecommendation } from '../../entities/training-recommendation.entity';
import { Employee } from '../../entities/employee.entity';
import { TrainingProgram } from '../../entities/training-program.entity';

import { AuthModule } from '../auth/auth.module';
import { TrainingRecommendationsController } from './training-recommendations.controller';
import { TrainingRecommendationsService } from './training-recommendations.service';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      TrainingRecommendation,
      Employee,
      TrainingProgram,
    ]),
  ],
  controllers: [TrainingRecommendationsController],
  providers: [TrainingRecommendationsService],
  exports: [TrainingRecommendationsService],
})
export class TrainingRecommendationsModule {}
