import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TrainingProgram } from '../../entities/training-program.entity';

import { AuthModule } from '../auth/auth.module';
import { TrainingProgramsController } from './training-programs.controller';
import { TrainingProgramsService } from './training-programs.service';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([TrainingProgram]),
  ],
  controllers: [TrainingProgramsController],
  providers: [TrainingProgramsService],
  exports: [TrainingProgramsService],
})
export class TrainingProgramsModule {}
