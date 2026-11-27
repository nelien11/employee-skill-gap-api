import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';

import { SkillAssessmentsService } from './skill-assessments.service';
import { CreateSkillAssessmentDto } from './dto/create-skill-assessment.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

import type { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class SkillAssessmentsController {
  constructor(
    private readonly assessmentsService: SkillAssessmentsService,
  ) {}

  // HR/Admin: GET /api/v1/skill-assessments
  @Get('skill-assessments')
  @Roles('HR', 'Admin')
  findAll(@Query('employeeId') employeeId?: string) {
    if (employeeId === undefined) {
      return this.assessmentsService.findAll();
    }

    const id = Number(employeeId);

    if (!Number.isInteger(id) || id < 1) {
      throw new BadRequestException('Invalid employee ID.');
    }

    return this.assessmentsService.findAll(id);
  }

  // HR/Admin: GET /api/v1/skill-assessments/:id
  @Get('skill-assessments/:id')
  @Roles('HR', 'Admin')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.assessmentsService.findOne(id);
  }

  // Employee can only view their own assessments.
  @Get('employees/:employeeId/skill-assessments')
  findByEmployee(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    this.checkEmployeeAccess(employeeId, user);

    return this.assessmentsService.findByEmployee(employeeId);
  }

  // HR/Admin: POST /api/v1/skill-assessments
  @Post('skill-assessments')
  @Roles('HR', 'Admin')
  create(@Body() dto: CreateSkillAssessmentDto) {
    return this.assessmentsService.create(dto);
  }

  private checkEmployeeAccess(
    employeeId: number,
    user: AuthenticatedUser,
  ): void {
    if (
      user.role === 'Employee' &&
      user.employeeId !== employeeId
    ) {
      throw new ForbiddenException(
        'You can only access your own assessments.',
      );
    }
  }
}
