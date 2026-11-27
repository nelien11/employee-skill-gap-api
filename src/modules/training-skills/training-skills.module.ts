import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TrainingSkill } from '../../entities/training-skill.entity';
import { TrainingProgram } from '../../entities/training-program.entity';
import { Skill } from '../../entities/skill.entity';

import { AuthModule } from '../auth/auth.module';
import { TrainingSkillsController } from './training-skills.controller';
import { TrainingSkillsService } from './training-skills.service';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      TrainingSkill,
      TrainingProgram,
      Skill,
    ]),
  ],
  controllers: [TrainingSkillsController],
  providers: [TrainingSkillsService],
  exports: [TrainingSkillsService],
})
export class TrainingSkillsModule {}
