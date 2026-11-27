import {
  ConflictException,
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';

import { TrainingProgram } from '../../entities/training-program.entity';

import { CreateTrainingProgramDto } from './dto/create-training-program.dto';
import { UpdateTrainingProgramDto } from './dto/update-training-program.dto';

@Injectable()
export class TrainingProgramsService {
  constructor(
    @InjectRepository(TrainingProgram)
    private readonly trainingRepository: Repository<TrainingProgram>,
  ) {}

  async findAll(): Promise<TrainingProgram[]> {
    return this.trainingRepository.find({
      order: {
        trainingId: 'ASC',
      },
    });
  }

  async findOne(id: number): Promise<TrainingProgram> {
    const training = await this.trainingRepository.findOneBy({
      trainingId: id,
    });

    if (!training) {
      throw new NotFoundException(
        'Training program not found.',
      );
    }

    return training;
  }

  async create(
    dto: CreateTrainingProgramDto,
  ): Promise<TrainingProgram> {
    return this.trainingRepository.save(
      this.trainingRepository.create(dto),
    );
  }

  async replace(
    id: number,
    dto: CreateTrainingProgramDto,
  ): Promise<TrainingProgram> {
    const training = await this.findOne(id);

    Object.assign(training, dto);

    return this.trainingRepository.save(training);
  }

  async update(
    id: number,
    dto: UpdateTrainingProgramDto,
  ): Promise<TrainingProgram> {
    const training = await this.findOne(id);

    if (Object.keys(dto).length === 0) {
      throw new BadRequestException(
        'Provide at least one field to update.',
      );
    }

    Object.assign(training, dto);

    return this.trainingRepository.save(training);
  }

  async remove(id: number): Promise<void> {
    const training = await this.findOne(id);

    try {
      await this.trainingRepository.remove(training);
    } catch (error: unknown) {
      if (this.isForeignKeyError(error)) {
        throw new ConflictException(
          'Training program has existing recommendations and cannot be deleted.',
        );
      }

      throw error;
    }
  }

  private isForeignKeyError(error: unknown): boolean {
    if (!(error instanceof QueryFailedError)) {
      return false;
    }

    return (
      (error.driverError as { code?: string }).code ===
      'ER_ROW_IS_REFERENCED_2'
    );
  }
}
