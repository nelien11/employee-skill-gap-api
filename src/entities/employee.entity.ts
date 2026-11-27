
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Position } from './position.entity';
import { SkillAssessment } from './skill-assessment.entity';
import { TrainingRecommendation } from './training-recommendation.entity';
import { UserAccount } from './user-account.entity';

@Entity({ name: 'Employee' })
export class Employee {
  @PrimaryGeneratedColumn({
    name: 'EmployeeID',
    type: 'int',
  })
  employeeId!: number;

  @Column({
    name: 'FullName',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  fullName!: string;

  @Column({
    name: 'Email',
    type: 'varchar',
    length: 100,
    unique: true,
    nullable: false,
  })
  email!: string;

  @Column({
    name: 'PositionID',
    type: 'int',
    nullable: false,
  })
  positionId!: number;

  @ManyToOne(
    () => Position,
    (position) => position.employees,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'PositionID',
    referencedColumnName: 'positionId',
  })
  position!: Position;

  @OneToMany(
    () => SkillAssessment,
    (assessment) => assessment.employee,
  )
  assessments!: SkillAssessment[];

  @OneToMany(
    () => TrainingRecommendation,
    (recommendation) => recommendation.employee,
  )
  recommendations!: TrainingRecommendation[];

  @OneToOne(
    () => UserAccount,
    (userAccount) => userAccount.employee,
  )
  userAccount?: UserAccount | null;
}
