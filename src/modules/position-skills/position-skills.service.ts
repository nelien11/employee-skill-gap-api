import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PositionSkill } from '../../entities/position-skill.entity';
import { Position } from '../../entities/position.entity';
import { Skill } from '../../entities/skill.entity';

import { CreatePositionSkillDto } from './dto/create-position-skill.dto';

@Injectable()
export class PositionSkillsService {
  constructor(
    @InjectRepository(PositionSkill)
    private readonly positionSkillRepository: Repository<PositionSkill>,

    @InjectRepository(Position)
    private readonly positionRepository: Repository<Position>,

    @InjectRepository(Skill)
    private readonly skillRepository: Repository<Skill>,
  ) {}

  async findByPosition(positionId: number) {
    await this.checkPosition(positionId);

    return this.positionSkillRepository.find({
      where: { positionId },
      relations: { skill: true },
      order: { positionSkillId: 'ASC' },
    });
  }

  async create(
    positionId: number,
    dto: CreatePositionSkillDto,
  ) {
    await this.checkPosition(positionId);
    await this.checkSkill(dto.skillId);

    const existing = await this.positionSkillRepository.findOneBy({
      positionId,
      skillId: dto.skillId,
    });

    if (existing) {
      throw new ConflictException(
        'This skill is already assigned to the position.',
      );
    }

    return this.positionSkillRepository.save(
      this.positionSkillRepository.create({
        positionId,
        skillId: dto.skillId,
        requiredLevel: dto.requiredLevel,
      }),
    );
  }

  async remove(
    positionId: number,
    skillId: number,
  ): Promise<void> {
    const record = await this.positionSkillRepository.findOneBy({
      positionId,
      skillId,
    });

    if (!record) {
      throw new NotFoundException(
        'Required position skill not found.',
      );
    }

    await this.positionSkillRepository.remove(record);
  }

  private async checkPosition(id: number): Promise<void> {
    const position = await this.positionRepository.findOneBy({
      positionId: id,
    });

    if (!position) {
      throw new NotFoundException('Position not found.');
    }
  }

  private async checkSkill(id: number): Promise<void> {
    const skill = await this.skillRepository.findOneBy({
      skillId: id,
    });

    if (!skill) {
      throw new NotFoundException('Skill not found.');
    }
  }
}
