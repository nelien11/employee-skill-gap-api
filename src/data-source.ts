
import 'reflect-metadata';
import 'dotenv/config';

import { join } from 'node:path';
import { DataSource } from 'typeorm';

import { Employee } from './entities/employee.entity';
import { Position } from './entities/position.entity';
import { Skill } from './entities/skill.entity';
import { PositionSkill } from './entities/position-skill.entity';
import { SkillAssessment } from './entities/skill-assessment.entity';
import { TrainingProgram } from './entities/training-program.entity';
import { TrainingSkill } from './entities/training-skill.entity';
import { TrainingRecommendation } from './entities/training-recommendation.entity';
import { UserAccount } from './entities/user-account.entity';

function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

const port = Number(process.env.DB_PORT ?? 3306);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('DB_PORT must be a valid port number.');
}

const AppDataSource = new DataSource({
  type: 'mysql',

  host: requiredEnv('DB_HOST'),
  port,

  username: requiredEnv('DB_USERNAME'),
  password: requiredEnv('DB_PASSWORD'),
  database: requiredEnv('DB_DATABASE'),

  charset: 'utf8mb4',

  entities: [
    Employee,
    Position,
    Skill,
    PositionSkill,
    SkillAssessment,
    TrainingProgram,
    TrainingSkill,
    TrainingRecommendation,
    UserAccount,
  ],

  migrations: [
    join(__dirname, 'migrations', '*{.ts,.js}'),
  ],

  migrationsTableName: 'typeorm_migrations',

  synchronize: false,

  logging: false,
});

export default AppDataSource;
