
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { TrainingSkill } from './training-skill.entity';
import { TrainingRecommendation } from './training-recommendation.entity';

@Entity({ name: 'TrainingProgram' })
export class TrainingProgram {
  @PrimaryGeneratedColumn({
    name: 'TrainingID',
    type: 'int',
  })
  trainingId!: number;

  @Column({
    name: 'TrainingName',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  trainingName!: string;

  @Column({
    name: 'Description',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  description!: string | null;

  @Column({
    name: 'Duration',
    type: 'int',
    nullable: false,
  })
  duration!: number;

  @OneToMany(
    () => TrainingSkill,
    (trainingSkill) => trainingSkill.trainingProgram,
  )
  trainingSkills!: TrainingSkill[];

  @OneToMany(
    () => TrainingRecommendation,
    (recommendation) => recommendation.trainingProgram,
  )
  recommendations!: TrainingRecommendation[];
}
