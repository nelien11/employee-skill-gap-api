import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  TypeOrmModule,
  TypeOrmModuleOptions,
} from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

// Feature modules
import { AuthModule } from './modules/auth/auth.module';
import { EmployeesModule } from './modules/employees/employees.module';
import { PositionsModule } from './modules/positions/positions.module';
import { SkillsModule } from './modules/skills/skills.module';
import { PositionSkillsModule } from './modules/position-skills/position-skills.module';
import { SkillAssessmentsModule } from './modules/skill-assessments/skill-assessments.module';
import { TrainingProgramsModule } from './modules/training-programs/training-programs.module';
import { TrainingSkillsModule } from './modules/training-skills/training-skills.module';
import { TrainingRecommendationsModule } from './modules/training-recommendations/training-recommendations.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Main MySQL connection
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

    // Authentication
    AuthModule,

    // System features
    EmployeesModule,
    PositionsModule,
    SkillsModule,
    PositionSkillsModule,
    SkillAssessmentsModule,
    TrainingProgramsModule,
    TrainingSkillsModule,
    TrainingRecommendationsModule,
  ],

  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {}
