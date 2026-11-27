
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { PositionSkill } from './position-skill.entity';
import { SkillAssessment } from './skill-assessment.entity';
import { TrainingSkill } from './training-skill.entity';

@Entity({ name: 'Skill' })
export class Skill {
  @PrimaryGeneratedColumn({
    name: 'SkillID',
    type: 'int',
  })
  skillId!: number;

  @Column({
    name: 'SkillName',
    type: 'varchar',
    length: 100,
    unique: true,
    nullable: false,
  })
  skillName!: string;

  @Column({
    name: 'Description',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  description!: string | null;

  @OneToMany(() => PositionSkill, (positionSkill) => positionSkill.skill)
  positionSkills!: PositionSkill[];

  @OneToMany(
    () => SkillAssessment,
    (assessment) => assessment.skill,
  )
  assessments!: SkillAssessment[];

  @OneToMany(
    () => TrainingSkill,
    (trainingSkill) => trainingSkill.skill,
  )
  trainingSkills!: TrainingSkill[];
}
