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

import { PositionSkillsService } from './position-skills.service';
import { CreatePositionSkillDto } from './dto/create-position-skill.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('positions/:positionId/required-skills')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PositionSkillsController {
  constructor(
    private readonly positionSkillsService: PositionSkillsService,
  ) {}

  @Get()
  findByPosition(
    @Param('positionId', ParseIntPipe) positionId: number,
  ) {
    return this.positionSkillsService.findByPosition(positionId);
  }

  @Post()
  @Roles('HR', 'Admin')
  create(
    @Param('positionId', ParseIntPipe) positionId: number,
    @Body() dto: CreatePositionSkillDto,
  ) {
    return this.positionSkillsService.create(positionId, dto);
  }

  @Delete(':skillId')
  @Roles('HR', 'Admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('positionId', ParseIntPipe) positionId: number,
    @Param('skillId', ParseIntPipe) skillId: number,
  ) {
    return this.positionSkillsService.remove(
      positionId,
      skillId,
    );
  }
}
