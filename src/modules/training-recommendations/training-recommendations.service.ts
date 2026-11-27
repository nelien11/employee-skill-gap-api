import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TrainingRecommendation } from '../../entities/training-recommendation.entity';
import { Employee } from '../../entities/employee.entity';
import { TrainingProgram } from '../../entities/training-program.entity';

import { CreateTrainingRecommendationDto } from './dto/create-training-recommendation.dto';
import { UpdateTrainingRecommendationDto } from './dto/update-training-recommendation.dto';

@Injectable()
export class TrainingRecommendationsService {
  constructor(
    @InjectRepository(TrainingRecommendation)
    private readonly recommendationRepository: Repository<TrainingRecommendation>,

    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,

    @InjectRepository(TrainingProgram)
    private readonly trainingRepository: Repository<TrainingProgram>,
  ) {}

  async findAll() {
    return this.recommendationRepository.find({
      relations: {
        employee: true,
        trainingProgram: true,
      },
      order: {
        recommendationId: 'ASC',
      },
    });
  }

  async findOne(id: number) {
    const recommendation = await this.recommendationRepository.findOne({
      where: {
        recommendationId: id,
      },
      relations: {
        employee: true,
        trainingProgram: true,
      },
    });

    if (!recommendation) {
      throw new NotFoundException(
        'Training recommendation not found.',
      );
    }

    return recommendation;
  }

  async findByEmployee(employeeId: number) {
    const employee = await this.employeeRepository.findOneBy({
      employeeId,
    });

    if (!employee) {
      throw new NotFoundException('Employee not found.');
    }

    return this.recommendationRepository.find({
      where: {
        employeeId,
      },
      relations: {
        trainingProgram: true,
      },
      order: {
        recommendationId: 'DESC',
      },
    });
  }

  async create(dto: CreateTrainingRecommendationDto) {
    const employee = await this.employeeRepository.findOneBy({
      employeeId: dto.employeeId,
    });

    if (!employee) {
      throw new NotFoundException('Employee not found.');
    }

    const training = await this.trainingRepository.findOneBy({
      trainingId: dto.trainingId,
    });

    if (!training) {
      throw new NotFoundException(
        'Training program not found.',
      );
    }

    const existing = await this.recommendationRepository.findOneBy({
      employeeId: dto.employeeId,
      trainingId: dto.trainingId,
    });

    if (existing) {
      throw new ConflictException(
        'This training program has already been recommended to the employee.',
      );
    }

    return this.recommendationRepository.save(
      this.recommendationRepository.create(dto),
    );
  }

  async updateStatus(
    id: number,
    dto: UpdateTrainingRecommendationDto,
  ) {
    const recommendation = await this.findOne(id);

    recommendation.status = dto.status;

    return this.recommendationRepository.save(recommendation);
  }
}
