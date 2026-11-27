import { Type } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  Max,
  Min,
} from 'class-validator';

export class CreateSkillAssessmentDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  employeeId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  skillId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  currentLevel!: number;

  @IsDateString()
  assessmentDate!: string;
}
