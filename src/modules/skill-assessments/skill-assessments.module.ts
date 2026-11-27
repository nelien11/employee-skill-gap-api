import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SkillAssessment } from '../../entities/skill-assessment.entity';
import { Employee } from '../../entities/employee.entity';
import { Skill } from '../../entities/skill.entity';

import { AuthModule } from '../auth/auth.module';
import { SkillAssessmentsController } from './skill-assessments.controller';
import { SkillAssessmentsService } from './skill-assessments.service';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      SkillAssessment,
      Employee,
      Skill,
    ]),
  ],
  controllers: [SkillAssessmentsController],
  providers: [SkillAssessmentsService],
  exports: [SkillAssessmentsService],
})
export class SkillAssessmentsModule {}
