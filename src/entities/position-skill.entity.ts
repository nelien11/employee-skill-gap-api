
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

import { Position } from './position.entity';
import { Skill } from './skill.entity';

@Entity({ name: 'PositionSkill' })
@Unique(
  'UQ_PositionSkill_Position_Skill',
  ['positionId', 'skillId'],
)
export class PositionSkill {
  @PrimaryGeneratedColumn({
    name: 'PositionSkillID',
    type: 'int',
  })
  positionSkillId!: number;

  @Column({
    name: 'PositionID',
    type: 'int',
    nullable: false,
  })
  positionId!: number;

  @Column({
    name: 'SkillID',
    type: 'int',
    nullable: false,
  })
  skillId!: number;

  @Column({
    name: 'RequiredLevel',
    type: 'int',
    nullable: false,
  })
  requiredLevel!: number;

  @ManyToOne(
    () => Position,
    (position) => position.positionSkills,
    {
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({
    name: 'PositionID',
    referencedColumnName: 'positionId',
  })
  position!: Position;

  @ManyToOne(
    () => Skill,
    (skill) => skill.positionSkills,
    {
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({
    name: 'SkillID',
    referencedColumnName: 'skillId',
  })
  skill!: Skill;
}
