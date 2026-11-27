
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Employee } from './employee.entity';
import { TrainingProgram } from './training-program.entity';

export type TrainingStatus =
  | 'Pending'
  | 'In Progress'
  | 'Completed';

@Entity({ name: 'TrainingRecommendation' })
export class TrainingRecommendation {
  @PrimaryGeneratedColumn({
    name: 'RecommendationID',
    type: 'int',
  })
  recommendationId!: number;

  @Column({
    name: 'EmployeeID',
    type: 'int',
    nullable: false,
  })
  employeeId!: number;

  @Column({
    name: 'TrainingID',
    type: 'int',
    nullable: false,
  })
  trainingId!: number;

  @Column({
    name: 'Status',
    type: 'varchar',
    length: 20,
    nullable: false,
  })
  status!: TrainingStatus;

  @Column({
    name: 'DateRecommended',
    type: 'date',
    nullable: false,
  })
  dateRecommended!: string;

  @ManyToOne(
    () => Employee,
    (employee) => employee.recommendations,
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
    () => TrainingProgram,
    (trainingProgram) => trainingProgram.recommendations,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'TrainingID',
    referencedColumnName: 'trainingId',
  })
  trainingProgram!: TrainingProgram;
}
