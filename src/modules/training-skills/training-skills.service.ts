import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TrainingSkill } from '../../entities/training-skill.entity';
import { TrainingProgram } from '../../entities/training-program.entity';
import { Skill } from '../../entities/skill.entity';

import { CreateTrainingSkillDto } from './dto/create-training-skill.dto';

@Injectable()
export class TrainingSkillsService {
  constructor(
    @InjectRepository(TrainingSkill)
    private readonly trainingSkillRepository: Repository<TrainingSkill>,

    @InjectRepository(TrainingProgram)
    private readonly trainingRepository: Repository<TrainingProgram>,

    @InjectRepository(Skill)
    private readonly skillRepository: Repository<Skill>,
  ) {}

  async findByTraining(trainingId: number) {
    await this.checkTraining(trainingId);

    return this.trainingSkillRepository.find({
      where: { trainingId },
      relations: { skill: true },
      order: { trainingSkillId: 'ASC' },
    });
  }

  async create(
    trainingId: number,
    dto: CreateTrainingSkillDto,
  ) {
    await this.checkTraining(trainingId);
    await this.checkSkill(dto.skillId);

    const existing = await this.trainingSkillRepository.findOneBy({
      trainingId,
      skillId: dto.skillId,
    });

    if (existing) {
      throw new ConflictException(
        'This skill is already included in the training program.',
      );
    }

    return this.trainingSkillRepository.save(
      this.trainingSkillRepository.create({
        trainingId,
        skillId: dto.skillId,
      }),
    );
  }

  async remove(
    trainingId: number,
    skillId: number,
  ): Promise<void> {
    const record = await this.trainingSkillRepository.findOneBy({
      trainingId,
      skillId,
    });

    if (!record) {
      throw new NotFoundException(
        'Training skill not found.',
      );
    }

    await this.trainingSkillRepository.remove(record);
  }

  private async checkTraining(id: number): Promise<void> {
    const training = await this.trainingRepository.findOneBy({
      trainingId: id,
    });

    if (!training) {
      throw new NotFoundException(
        'Training program not found.',
      );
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
