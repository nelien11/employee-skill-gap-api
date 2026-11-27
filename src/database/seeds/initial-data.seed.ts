
import 'dotenv/config';

import bcrypt from 'bcrypt';

import AppDataSource from '../../data-source';

import { Employee } from '../../entities/employee.entity';
import { Position } from '../../entities/position.entity';
import { Skill } from '../../entities/skill.entity';
import { PositionSkill } from '../../entities/position-skill.entity';
import { SkillAssessment } from '../../entities/skill-assessment.entity';
import { TrainingProgram } from '../../entities/training-program.entity';
import { TrainingSkill } from '../../entities/training-skill.entity';
import {
  TrainingRecommendation,
  TrainingStatus,
} from '../../entities/training-recommendation.entity';
import {
  UserAccount,
  UserRole,
} from '../../entities/user-account.entity';

function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

async function seedDatabase(): Promise<void> {
  try {
    console.log('Connecting to MySQL...');

    await AppDataSource.initialize();

    console.log('Database connected.');

    await AppDataSource.transaction(async (manager) => {
      const positionRepo = manager.getRepository(Position);
      const skillRepo = manager.getRepository(Skill);
      const positionSkillRepo = manager.getRepository(PositionSkill);
      const trainingRepo = manager.getRepository(TrainingProgram);
      const trainingSkillRepo = manager.getRepository(TrainingSkill);
      const employeeRepo = manager.getRepository(Employee);
      const userAccountRepo = manager.getRepository(UserAccount);
      const assessmentRepo = manager.getRepository(SkillAssessment);
      const recommendationRepo = manager.getRepository(
        TrainingRecommendation,
      );

      // ----------------------------------
      // 1. Create Job Positions
      // ----------------------------------

      const positions = [
        {
          positionName: 'System Administrator',
          department: 'IT',
        },
        {
          positionName: 'HR Manager',
          department: 'Human Resources',
        },
        {
          positionName: 'Software Developer',
          department: 'IT',
        },
      ];

      const positionMap = new Map<string, Position>();

      for (const item of positions) {
        let position = await positionRepo.findOneBy({
          positionName: item.positionName,
        });

        if (!position) {
          position = await positionRepo.save(
            positionRepo.create(item),
          );
        }

        positionMap.set(item.positionName, position);
      }

      console.log('Job positions prepared.');

      // ----------------------------------
      // 2. Create Skills
      // ----------------------------------

      const skills = [
        {
          skillName: 'Communication',
          description: 'Ability to communicate effectively.',
        },
        {
          skillName: 'Problem Solving',
          description: 'Ability to identify and solve problems.',
        },
        {
          skillName: 'Programming',
          description: 'Ability to write computer programs.',
        },
        {
          skillName: 'Database Management',
          description: 'Ability to manage databases.',
        },
        {
          skillName: 'Network Administration',
          description: 'Ability to manage computer networks.',
        },
      ];

      const skillMap = new Map<string, Skill>();

      for (const item of skills) {
        let skill = await skillRepo.findOneBy({
          skillName: item.skillName,
        });

        if (!skill) {
          skill = await skillRepo.save(skillRepo.create(item));
        }

        skillMap.set(item.skillName, skill);
      }

      console.log('Skills prepared.');

      // ----------------------------------
      // 3. Connect Positions and Skills
      // ----------------------------------

      const positionRequirements = [
        ['System Administrator', 'Problem Solving', 4],
        ['System Administrator', 'Network Administration', 4],
        ['System Administrator', 'Database Management', 3],

        ['HR Manager', 'Communication', 4],
        ['HR Manager', 'Problem Solving', 3],
        ['HR Manager', 'Database Management', 2],

        ['Software Developer', 'Programming', 4],
        ['Software Developer', 'Problem Solving', 4],
        ['Software Developer', 'Database Management', 3],
      ] as const;

      for (const [positionName, skillName, level] of positionRequirements) {
        const position = positionMap.get(positionName);
        const skill = skillMap.get(skillName);

        if (!position || !skill) {
          throw new Error(`Missing position or skill: ${skillName}`);
        }

        const existing = await positionSkillRepo.findOneBy({
          positionId: position.positionId,
          skillId: skill.skillId,
        });

        if (!existing) {
          await positionSkillRepo.save(
            positionSkillRepo.create({
              positionId: position.positionId,
              skillId: skill.skillId,
              requiredLevel: level,
            }),
          );
        }
      }

      console.log('Position requirements prepared.');

      // ----------------------------------
      // 4. Create Training Programs
      // ----------------------------------

      const trainingPrograms = [
        {
          trainingName: 'Programming Fundamentals',
          description: 'Introduction to programming concepts.',
          duration: 12,
        },
        {
          trainingName: 'Database Management Basics',
          description: 'Introduction to database management.',
          duration: 8,
        },
        {
          trainingName: 'Network Troubleshooting',
          description: 'Basic network troubleshooting techniques.',
          duration: 10,
        },
        {
          trainingName: 'Workplace Communication',
          description: 'Improving workplace communication skills.',
          duration: 6,
        },
      ];

      const trainingMap = new Map<string, TrainingProgram>();

      for (const item of trainingPrograms) {
        let training = await trainingRepo.findOneBy({
          trainingName: item.trainingName,
        });

        if (!training) {
          training = await trainingRepo.save(
            trainingRepo.create(item),
          );
        }

        trainingMap.set(item.trainingName, training);
      }

      console.log('Training programs prepared.');

      // ----------------------------------
      // 5. Connect Training and Skills
      // ----------------------------------

      const trainingRequirements = [
        ['Programming Fundamentals', 'Programming'],
        ['Programming Fundamentals', 'Problem Solving'],
        ['Database Management Basics', 'Database Management'],
        ['Network Troubleshooting', 'Network Administration'],
        ['Network Troubleshooting', 'Problem Solving'],
        ['Workplace Communication', 'Communication'],
      ];

      for (const [trainingName, skillName] of trainingRequirements) {
        const training = trainingMap.get(trainingName);
        const skill = skillMap.get(skillName);

        if (!training || !skill) {
          throw new Error(`Missing training or skill: ${skillName}`);
        }

        const existing = await trainingSkillRepo.findOneBy({
          trainingId: training.trainingId,
          skillId: skill.skillId,
        });

        if (!existing) {
          await trainingSkillRepo.save(
            trainingSkillRepo.create({
              trainingId: training.trainingId,
              skillId: skill.skillId,
            }),
          );
        }
      }

      console.log('Training skills prepared.');

      // ----------------------------------
      // 6. Prepare User Accounts
      // ----------------------------------

      const accountSeeds: {
        fullName: string;
        email: string;
        password: string;
        role: UserRole;
        positionName: string;
      }[] = [
        {
          fullName: requiredEnv('SEED_ADMIN_NAME'),
          email: requiredEnv('SEED_ADMIN_EMAIL').toLowerCase(),
          password: requiredEnv('SEED_ADMIN_PASSWORD'),
          role: 'Admin',
          positionName: 'System Administrator',
        },
        {
          fullName: requiredEnv('SEED_HR_NAME'),
          email: requiredEnv('SEED_HR_EMAIL').toLowerCase(),
          password: requiredEnv('SEED_HR_PASSWORD'),
          role: 'HR',
          positionName: 'HR Manager',
        },
        {
          fullName: requiredEnv('SEED_EMPLOYEE_NAME'),
          email: requiredEnv('SEED_EMPLOYEE_EMAIL').toLowerCase(),
          password: requiredEnv('SEED_EMPLOYEE_PASSWORD'),
          role: 'Employee',
          positionName: 'Software Developer',
        },
      ];

      const employeesByRole = new Map<UserRole, Employee>();

      for (const account of accountSeeds) {
        if (Buffer.byteLength(account.password, 'utf8') > 72) {
          throw new Error(
            `${account.role} password must not exceed 72 UTF-8 bytes.`,
          );
        }

        if (account.password.length < 12) {
          throw new Error(
            `${account.role} password must contain at least 12 characters.`,
          );
        }

        const position = positionMap.get(account.positionName);

        if (!position) {
          throw new Error(`Position not found: ${account.positionName}`);
        }

        let employee = await employeeRepo.findOneBy({
          email: account.email,
        });

        if (!employee) {
          employee = await employeeRepo.save(
            employeeRepo.create({
              fullName: account.fullName,
              email: account.email,
              positionId: position.positionId,
            }),
          );
        }

        let userAccount = await userAccountRepo.findOneBy({
          employeeId: employee.employeeId,
        });

        if (!userAccount) {
          const passwordHash = await bcrypt.hash(account.password, 12);

          userAccount = userAccountRepo.create({
            employeeId: employee.employeeId,
            employee,
            passwordHash,
            role: account.role,
          });

          await userAccountRepo.save(userAccount);

          console.log(`${account.role} account created.`);
        } else {
          console.log(
            `${account.role} account already exists. Keeping existing credentials.`,
          );
        }

        employeesByRole.set(account.role, employee);
      }

      // ----------------------------------
      // 7. Create Sample Skill Assessments
      // ----------------------------------

      const sampleEmployee = employeesByRole.get('Employee');

      if (!sampleEmployee) {
        throw new Error('Sample employee account was not prepared.');
      }

      const assessmentSeeds = [
        ['Programming', 3],
        ['Problem Solving', 3],
        ['Database Management', 2],
      ] as const;

      const today = getToday();

      for (const [skillName, level] of assessmentSeeds) {
        const skill = skillMap.get(skillName);

        if (!skill) {
          throw new Error(`Skill not found: ${skillName}`);
        }

        const existing = await assessmentRepo.findOneBy({
          employeeId: sampleEmployee.employeeId,
          skillId: skill.skillId,
        });

        if (!existing) {
          await assessmentRepo.save(
            assessmentRepo.create({
              employeeId: sampleEmployee.employeeId,
              skillId: skill.skillId,
              currentLevel: level,
              assessmentDate: today,
            }),
          );
        }
      }

      console.log('Sample skill assessments prepared.');

      // ----------------------------------
      // 8. Create Training Recommendations
      // ----------------------------------

      const recommendationSeeds = [
        'Programming Fundamentals',
        'Database Management Basics',
      ];

      for (const trainingName of recommendationSeeds) {
        const training = trainingMap.get(trainingName);

        if (!training) {
          throw new Error(`Training not found: ${trainingName}`);
        }

        const existing = await recommendationRepo.findOneBy({
          employeeId: sampleEmployee.employeeId,
          trainingId: training.trainingId,
        });

        if (!existing) {
          const status: TrainingStatus = 'Pending';

          await recommendationRepo.save(
            recommendationRepo.create({
              employeeId: sampleEmployee.employeeId,
              trainingId: training.trainingId,
              status,
              dateRecommended: today,
            }),
          );
        }
      }

      console.log('Training recommendations prepared.');
    });

    console.log('--------------------------------');
    console.log('DATABASE SEEDING COMPLETED');
    console.log('--------------------------------');
    console.log('Positions: 3');
    console.log('Skills: 5');
    console.log('Position requirements: 9');
    console.log('Training programs: 4');
    console.log('Training skills: 6');
    console.log('Testing accounts: 3');
    console.log('Sample assessments: 3');
    console.log('Training recommendations: 2');
    console.log('Passwords were hashed; no plain-text passwords stored.');
  } catch (error) {
    console.error('DATABASE SEEDING FAILED:', error);
    process.exitCode = 1;
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

void seedDatabase();
