
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Employee } from './employee.entity';
import { PositionSkill } from './position-skill.entity';

@Entity({ name: 'Position' })
export class Position {
  @PrimaryGeneratedColumn({
    name: 'PositionID',
    type: 'int',
  })
  positionId!: number;

  @Column({
    name: 'PositionName',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  positionName!: string;

  @Column({
    name: 'Department',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  department!: string;

  @OneToMany(() => Employee, (employee) => employee.position)
  employees!: Employee[];

  @OneToMany(
    () => PositionSkill,
    (positionSkill) => positionSkill.position,
  )
  positionSkills!: PositionSkill[];
}
