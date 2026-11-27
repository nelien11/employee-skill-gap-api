import { Type } from 'class-transformer';
import {
  IsInt,
  Min,
} from 'class-validator';

export class CreateTrainingSkillDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  skillId!: number;
}
