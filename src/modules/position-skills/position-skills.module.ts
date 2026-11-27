import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PositionSkill } from '../../entities/position-skill.entity';
import { Position } from '../../entities/position.entity';
import { Skill } from '../../entities/skill.entity';

import { AuthModule } from '../auth/auth.module';
import { PositionSkillsController } from './position-skills.controller';
import { PositionSkillsService } from './position-skills.service';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      PositionSkill,
      Position,
      Skill,
    ]),
  ],
  controllers: [PositionSkillsController],
  providers: [PositionSkillsService],
  exports: [PositionSkillsService],
})
export class PositionSkillsModule {}
