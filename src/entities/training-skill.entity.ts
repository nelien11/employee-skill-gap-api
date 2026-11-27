
import {
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Column,
  Unique,
} from 'typeorm';

import { TrainingProgram } from './training-program.entity';
import { Skill } from './skill.entity';

@Entity({ name: 'TrainingSkill' })
@Unique(
  'UQ_TrainingSkill_Training_Skill',
  ['trainingId', 'skillId'],
)
export class TrainingSkill {
  @PrimaryGeneratedColumn({
    name: 'TrainingSkillID',
    type: 'int',
  })
  trainingSkillId!: number;

  @Column({
    name: 'TrainingID',
    type: 'int',
    nullable: false,
  })
  trainingId!: number;

  @Column({
    name: 'SkillID',
    type: 'int',
    nullable: false,
  })
  skillId!: number;

  @ManyToOne(
    () => TrainingProgram,
    (trainingProgram) => trainingProgram.trainingSkills,
    {
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({
    name: 'TrainingID',
    referencedColumnName: 'trainingId',
  })
  trainingProgram!: TrainingProgram;

  @ManyToOne(
    () => Skill,
    (skill) => skill.trainingSkills,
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
