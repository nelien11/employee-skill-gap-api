import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SkillAssessment } from '../../entities/skill-assessment.entity';
import { Employee } from '../../entities/employee.entity';
import { Skill } from '../../entities/skill.entity';

import { CreateSkillAssessmentDto } from './dto/create-skill-assessment.dto';

@Injectable()
export class SkillAssessmentsService {
  constructor(
    @InjectRepository(SkillAssessment)
    private readonly assessmentRepository: Repository<SkillAssessment>,

    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,

    @InjectRepository(Skill)
    private readonly skillRepository: Repository<Skill>,
  ) {}

  async findAll(employeeId?: number) {
    const query = this.assessmentRepository
      .createQueryBuilder('assessment')
      .leftJoinAndSelect('assessment.employee', 'employee')
      .leftJoinAndSelect('assessment.skill', 'skill')
      .orderBy('assessment.assessmentDate', 'DESC');

    if (employeeId !== undefined) {
      query.where('assessment.employeeId = :employeeId', {
        employeeId,
      });
    }

    return query.getMany();
  }

  async findOne(id: number) {
    const assessment = await this.assessmentRepository.findOne({
      where: { assessmentId: id },
      relations: {
        employee: true,
        skill: true,
      },
    });

    if (!assessment) {
      throw new NotFoundException(
        'Skill assessment not found.',
      );
    }

    return assessment;
  }

  async findByEmployee(employeeId: number) {
    const employee = await this.employeeRepository.findOneBy({
      employeeId,
    });

    if (!employee) {
      throw new NotFoundException('Employee not found.');
    }

    return this.findAll(employeeId);
  }

  async create(dto: CreateSkillAssessmentDto) {
    const employee = await this.employeeRepository.findOneBy({
      employeeId: dto.employeeId,
    });

    if (!employee) {
      throw new NotFoundException('Employee not found.');
    }

    const skill = await this.skillRepository.findOneBy({
      skillId: dto.skillId,
    });

    if (!skill) {
      throw new NotFoundException('Skill not found.');
    }

    return this.assessmentRepository.save(
      this.assessmentRepository.create({
        employeeId: dto.employeeId,
        skillId: dto.skillId,
        currentLevel: dto.currentLevel,
        assessmentDate: dto.assessmentDate,
      }),
    );
  }
}
