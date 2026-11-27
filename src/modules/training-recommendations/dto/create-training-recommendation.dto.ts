import { Type } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsInt,
  Min,
} from 'class-validator';

export class CreateTrainingRecommendationDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  employeeId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  trainingId!: number;

  @IsIn(['Pending', 'In Progress', 'Completed'])
  status!: 'Pending' | 'In Progress' | 'Completed';

  @IsDateString()
  dateRecommended!: string;
}
