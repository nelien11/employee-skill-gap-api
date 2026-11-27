import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateTrainingProgramDto {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  trainingName!: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string | null;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  duration!: number;
}
