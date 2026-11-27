import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { TrainingRecommendationsService } from './training-recommendations.service';

import { CreateTrainingRecommendationDto } from './dto/create-training-recommendation.dto';
import { UpdateTrainingRecommendationDto } from './dto/update-training-recommendation.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

import type { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class TrainingRecommendationsController {
  constructor(
    private readonly recommendationService: TrainingRecommendationsService,
  ) {}

  // HR/Admin: View all recommendations
  @Get('training-recommendations')
  @Roles('HR', 'Admin')
  findAll() {
    return this.recommendationService.findAll();
  }

  // HR/Admin: View one recommendation
  @Get('training-recommendations/:id')
  @Roles('HR', 'Admin')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.recommendationService.findOne(id);
  }

  // Employee can only view their own recommendations.
  @Get('employees/:employeeId/training-recommendations')
  findByEmployee(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    if (
      user.role === 'Employee' &&
      user.employeeId !== employeeId
    ) {
      throw new ForbiddenException(
        'You can only view your own recommendations.',
      );
    }

    return this.recommendationService.findByEmployee(employeeId);
  }

  // HR/Admin: Create a recommendation
  @Post('training-recommendations')
  @Roles('HR', 'Admin')
  create(@Body() dto: CreateTrainingRecommendationDto) {
    return this.recommendationService.create(dto);
  }

  // HR/Admin: Update recommendation status
  @Patch('training-recommendations/:id')
  @Roles('HR', 'Admin')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTrainingRecommendationDto,
  ) {
    return this.recommendationService.updateStatus(id, dto);
  }
}
