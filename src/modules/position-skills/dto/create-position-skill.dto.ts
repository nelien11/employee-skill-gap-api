import { Type } from 'class-transformer';
import {
  IsInt,
  Max,
  Min,
} from 'class-validator';

export class CreatePositionSkillDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  skillId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  requiredLevel!: number;
}
