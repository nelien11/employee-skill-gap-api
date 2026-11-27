import {
  ConflictException,
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';

import { Position } from '../../entities/position.entity';

import { CreatePositionDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';

@Injectable()
export class PositionsService {
  constructor(
    @InjectRepository(Position)
    private readonly positionRepository: Repository<Position>,
  ) {}

  async findAll(): Promise<Position[]> {
    return this.positionRepository.find({
      order: {
        positionId: 'ASC',
      },
    });
  }

  async findOne(id: number): Promise<Position> {
    const position = await this.positionRepository.findOneBy({
      positionId: id,
    });

    if (!position) {
      throw new NotFoundException('Position not found.');
    }

    return position;
  }

  async create(dto: CreatePositionDto): Promise<Position> {
    const position = this.positionRepository.create(dto);

    return this.positionRepository.save(position);
  }

  async replace(
    id: number,
    dto: CreatePositionDto,
  ): Promise<Position> {
    const position = await this.findOne(id);

    position.positionName = dto.positionName;
    position.department = dto.department;

    return this.positionRepository.save(position);
  }

  async update(
    id: number,
    dto: UpdatePositionDto,
  ): Promise<Position> {
    const position = await this.findOne(id);

    if (Object.keys(dto).length === 0) {
      throw new BadRequestException(
        'Provide at least one field to update.',
      );
    }

    Object.assign(position, dto);

    return this.positionRepository.save(position);
  }

  async remove(id: number): Promise<void> {
    const position = await this.findOne(id);

    try {
      await this.positionRepository.remove(position);
    } catch (error: unknown) {
      if (this.isForeignKeyError(error)) {
        throw new ConflictException(
          'Position is assigned to existing employees and cannot be deleted.',
        );
      }

      throw error;
    }
  }

  private isForeignKeyError(error: unknown): boolean {
    if (!(error instanceof QueryFailedError)) {
      return false;
    }

    const driverError = error.driverError as { code?: string };

    return driverError.code === 'ER_ROW_IS_REFERENCED_2';
  }
}
