
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Employee } from './employee.entity';
import { Skill } from './skill.entity';

@Entity({ name: 'SkillAssessment' })
export class SkillAssessment {
  @PrimaryGeneratedColumn({
    name: 'AssessmentID',
    type: 'int',
  })
  assessmentId!: number;

  @Column({
    name: 'EmployeeID',
    type: 'int',
    nullable: false,
  })
  employeeId!: number;

  @Column({
    name: 'SkillID',
    type: 'int',
    nullable: false,
  })
  skillId!: number;

  @Column({
    name: 'CurrentLevel',
    type: 'int',
    nullable: false,
  })
  currentLevel!: number;

  @Column({
    name: 'AssessmentDate',
    type: 'date',
    nullable: false,
  })
  assessmentDate!: string;

  @ManyToOne(
    () => Employee,
    (employee) => employee.assessments,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'EmployeeID',
    referencedColumnName: 'employeeId',
  })
  employee!: Employee;

  @ManyToOne(
    () => Skill,
    (skill) => skill.assessments,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'SkillID',
    referencedColumnName: 'skillId',
  })
  skill!: Skill;
}
