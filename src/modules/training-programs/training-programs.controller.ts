import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';

import { TrainingProgramsService } from './training-programs.service';

import { CreateTrainingProgramDto } from './dto/create-training-program.dto';
import { UpdateTrainingProgramDto } from './dto/update-training-program.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('training-programs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TrainingProgramsController {
  constructor(
    private readonly trainingService: TrainingProgramsService,
  ) {}

  @Get()
  findAll() {
    return this.trainingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.trainingService.findOne(id);
  }

  @Post()
  @Roles('HR', 'Admin')
  create(@Body() dto: CreateTrainingProgramDto) {
    return this.trainingService.create(dto);
  }

  @Put(':id')
  @Roles('HR', 'Admin')
  replace(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateTrainingProgramDto,
  ) {
    return this.trainingService.replace(id, dto);
  }

  @Patch(':id')
  @Roles('HR', 'Admin')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTrainingProgramDto,
  ) {
    return this.trainingService.update(id, dto);
  }

  @Delete(':id')
  @Roles('HR', 'Admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.trainingService.remove(id);
  }
}
