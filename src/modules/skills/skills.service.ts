import {
  ConflictException,
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';

import { Skill } from '../../entities/skill.entity';

import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill)
    private readonly skillRepository: Repository<Skill>,
  ) {}

  async findAll(): Promise<Skill[]> {
    return this.skillRepository.find({
      order: {
        skillId: 'ASC',
      },
    });
  }

  async findOne(id: number): Promise<Skill> {
    const skill = await this.skillRepository.findOneBy({
      skillId: id,
    });

    if (!skill) {
      throw new NotFoundException('Skill not found.');
    }

    return skill;
  }

  async create(dto: CreateSkillDto): Promise<Skill> {
    const existing = await this.skillRepository.findOneBy({
      skillName: dto.skillName,
    });

    if (existing) {
      throw new ConflictException('Skill name already exists.');
    }

    try {
      return await this.skillRepository.save(
        this.skillRepository.create(dto),
      );
    } catch (error: unknown) {
      if (this.isDuplicateError(error)) {
        throw new ConflictException('Skill name already exists.');
      }

      throw error;
    }
  }

  async replace(
    id: number,
    dto: CreateSkillDto,
  ): Promise<Skill> {
    const skill = await this.findOne(id);

    await this.checkDuplicateName(dto.skillName, id);

    Object.assign(skill, dto);

    try {
      return await this.skillRepository.save(skill);
    } catch (error: unknown) {
      if (this.isDuplicateError(error)) {
        throw new ConflictException('Skill name already exists.');
      }

      throw error;
    }
  }

  async update(
    id: number,
    dto: UpdateSkillDto,
  ): Promise<Skill> {
    const skill = await this.findOne(id);

    if (Object.keys(dto).length === 0) {
      throw new BadRequestException(
        'Provide at least one field to update.',
      );
    }

    if (dto.skillName !== undefined) {
      await this.checkDuplicateName(dto.skillName, id);
    }

    Object.assign(skill, dto);

    return this.skillRepository.save(skill);
  }

  async remove(id: number): Promise<void> {
    const skill = await this.findOne(id);

    try {
      await this.skillRepository.remove(skill);
    } catch (error: unknown) {
      if (this.isForeignKeyError(error)) {
        throw new ConflictException(
          'Skill has existing assessments and cannot be deleted.',
        );
      }

      throw error;
    }
  }

  private async checkDuplicateName(
    name: string,
    currentId: number,
  ): Promise<void> {
    const existing = await this.skillRepository.findOneBy({
      skillName: name,
    });

    if (existing && existing.skillId !== currentId) {
      throw new ConflictException('Skill name already exists.');
    }
  }

  private isDuplicateError(error: unknown): boolean {
    if (!(error instanceof QueryFailedError)) {
      return false;
    }

    return (error.driverError as { code?: string }).code === 'ER_DUP_ENTRY';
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
