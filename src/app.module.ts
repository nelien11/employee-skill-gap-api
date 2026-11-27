import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm'

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { Employee } from './entities/employee.entity';
import { Position } from './entities/position.entity';
import { Skill } from './entities/skill.entity';
import { PositionSkill } from './entities/position-skill.entity';
import { SkillAssessment } from './entities/skill-assessment.entity';
import { TrainingProgram } from './entities/training-program.entity';
import { TrainingSkill } from './entities/training-skill.entity';
import { TrainingRecommendation } from './entities/training-recommendation.entity';
import { UserAccount } from './entities/user-account.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: (
        configService: ConfigService,
      ): TypeOrmModuleOptions => ({
        type: 'mysql',

        host: configService.getOrThrow<string>('DB_HOST'),

        port: Number(
          configService.getOrThrow<string>('DB_PORT'),
        ),

        username: configService.getOrThrow<string>('DB_USERNAME'),

        password: configService.getOrThrow<string>('DB_PASSWORD'),

        database: configService.getOrThrow<string>('DB_DATABASE'),

        charset: 'utf8mb4',

        autoLoadEntities: true,
        synchronize: false,
      }),
    }),
    TypeOrmModule.forFeature([
      Employee,
      Position,
      Skill,
      PositionSkill,
      SkillAssessment,
      TrainingProgram,
      TrainingSkill,
      TrainingRecommendation,
      UserAccount,
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
