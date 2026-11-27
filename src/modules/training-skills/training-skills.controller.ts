import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';

import { TrainingSkillsService } from './training-skills.service';
import { CreateTrainingSkillDto } from './dto/create-training-skill.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('training-programs/:trainingId/skills')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TrainingSkillsController {
  constructor(
    private readonly trainingSkillsService: TrainingSkillsService,
  ) {}

  @Get()
  findByTraining(
    @Param('trainingId', ParseIntPipe) trainingId: number,
  ) {
    return this.trainingSkillsService.findByTraining(trainingId);
  }

  @Post()
  @Roles('HR', 'Admin')
  create(
    @Param('trainingId', ParseIntPipe) trainingId: number,
    @Body() dto: CreateTrainingSkillDto,
  ) {
    return this.trainingSkillsService.create(
      trainingId,
      dto,
    );
  }

  @Delete(':skillId')
  @Roles('HR', 'Admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('trainingId', ParseIntPipe) trainingId: number,
    @Param('skillId', ParseIntPipe) skillId: number,
  ) {
    return this.trainingSkillsService.remove(
      trainingId,
      skillId,
    );
  }
}
