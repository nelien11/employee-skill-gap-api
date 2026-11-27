import { IsIn } from 'class-validator';

export class UpdateTrainingRecommendationDto {
  @IsIn(['Pending', 'In Progress', 'Completed'])
  status!: 'Pending' | 'In Progress' | 'Completed';
}
