import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1795781868854 implements MigrationInterface {
    name = 'InitialSchema1795781868854'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`SkillAssessment\` (\`AssessmentID\` int NOT NULL AUTO_INCREMENT, \`EmployeeID\` int NOT NULL, \`SkillID\` int NOT NULL, \`CurrentLevel\` int NOT NULL, \`AssessmentDate\` date NOT NULL, PRIMARY KEY (\`AssessmentID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`TrainingRecommendation\` (\`RecommendationID\` int NOT NULL AUTO_INCREMENT, \`EmployeeID\` int NOT NULL, \`TrainingID\` int NOT NULL, \`Status\` varchar(20) NOT NULL, \`DateRecommended\` date NOT NULL, PRIMARY KEY (\`RecommendationID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`TrainingProgram\` (\`TrainingID\` int NOT NULL AUTO_INCREMENT, \`TrainingName\` varchar(100) NOT NULL, \`Description\` varchar(255) NULL, \`Duration\` int NOT NULL, PRIMARY KEY (\`TrainingID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`TrainingSkill\` (\`TrainingSkillID\` int NOT NULL AUTO_INCREMENT, \`TrainingID\` int NOT NULL, \`SkillID\` int NOT NULL, UNIQUE INDEX \`UQ_TrainingSkill_Training_Skill\` (\`TrainingID\`, \`SkillID\`), PRIMARY KEY (\`TrainingSkillID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Skill\` (\`SkillID\` int NOT NULL AUTO_INCREMENT, \`SkillName\` varchar(100) NOT NULL, \`Description\` varchar(255) NULL, UNIQUE INDEX \`IDX_ac846e8860b8b876a902f5d880\` (\`SkillName\`), PRIMARY KEY (\`SkillID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`PositionSkill\` (\`PositionSkillID\` int NOT NULL AUTO_INCREMENT, \`PositionID\` int NOT NULL, \`SkillID\` int NOT NULL, \`RequiredLevel\` int NOT NULL, UNIQUE INDEX \`UQ_PositionSkill_Position_Skill\` (\`PositionID\`, \`SkillID\`), PRIMARY KEY (\`PositionSkillID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Position\` (\`PositionID\` int NOT NULL AUTO_INCREMENT, \`PositionName\` varchar(100) NOT NULL, \`Department\` varchar(100) NOT NULL, PRIMARY KEY (\`PositionID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`UserAccount\` (\`UserID\` int NOT NULL AUTO_INCREMENT, \`EmployeeID\` int NOT NULL, \`PasswordHash\` varchar(255) NOT NULL, \`Role\` varchar(20) NOT NULL, UNIQUE INDEX \`IDX_262d155205f72614fc893458f0\` (\`EmployeeID\`), UNIQUE INDEX \`REL_262d155205f72614fc893458f0\` (\`EmployeeID\`), PRIMARY KEY (\`UserID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Employee\` (\`EmployeeID\` int NOT NULL AUTO_INCREMENT, \`FullName\` varchar(100) NOT NULL, \`Email\` varchar(100) NOT NULL, \`PositionID\` int NOT NULL, UNIQUE INDEX \`IDX_d5fdd84484b5a5d60a50a004a0\` (\`Email\`), PRIMARY KEY (\`EmployeeID\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`SkillAssessment\` ADD CONSTRAINT \`FK_ce87c4dddc60482c2ab1616980d\` FOREIGN KEY (\`EmployeeID\`) REFERENCES \`Employee\`(\`EmployeeID\`) ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`SkillAssessment\` ADD CONSTRAINT \`FK_8d061799661479cee99607bb250\` FOREIGN KEY (\`SkillID\`) REFERENCES \`Skill\`(\`SkillID\`) ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`TrainingRecommendation\` ADD CONSTRAINT \`FK_57b84fd382422435cd7ac5a9706\` FOREIGN KEY (\`EmployeeID\`) REFERENCES \`Employee\`(\`EmployeeID\`) ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`TrainingRecommendation\` ADD CONSTRAINT \`FK_ff350b671621520156fa2480202\` FOREIGN KEY (\`TrainingID\`) REFERENCES \`TrainingProgram\`(\`TrainingID\`) ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`TrainingSkill\` ADD CONSTRAINT \`FK_27d01c1632ef4908171a596f823\` FOREIGN KEY (\`TrainingID\`) REFERENCES \`TrainingProgram\`(\`TrainingID\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`TrainingSkill\` ADD CONSTRAINT \`FK_2aed63d3fb5766eed4ca1c53d06\` FOREIGN KEY (\`SkillID\`) REFERENCES \`Skill\`(\`SkillID\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`PositionSkill\` ADD CONSTRAINT \`FK_857159886447a21b1f34afd8fec\` FOREIGN KEY (\`PositionID\`) REFERENCES \`Position\`(\`PositionID\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`PositionSkill\` ADD CONSTRAINT \`FK_2147d1f4a7640d90d0aaeba7173\` FOREIGN KEY (\`SkillID\`) REFERENCES \`Skill\`(\`SkillID\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`UserAccount\` ADD CONSTRAINT \`FK_262d155205f72614fc893458f0a\` FOREIGN KEY (\`EmployeeID\`) REFERENCES \`Employee\`(\`EmployeeID\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Employee\` ADD CONSTRAINT \`FK_9943f281ea61fad2cb9ede3b78e\` FOREIGN KEY (\`PositionID\`) REFERENCES \`Position\`(\`PositionID\`) ON DELETE RESTRICT ON UPDATE NO ACTION`);

        await queryRunner.query(`
        ALTER TABLE \`PositionSkill\`
        ADD CONSTRAINT \`CHK_PositionSkill_RequiredLevel\`
        CHECK (\`RequiredLevel\` BETWEEN 1 AND 5)
        `);

        await queryRunner.query(`
        ALTER TABLE \`SkillAssessment\`
        ADD CONSTRAINT \`CHK_SkillAssessment_CurrentLevel\`
        CHECK (\`CurrentLevel\` BETWEEN 1 AND 5)
        `);

        await queryRunner.query(`
        ALTER TABLE \`TrainingProgram\`
        ADD CONSTRAINT \`CHK_TrainingProgram_Duration\`
        CHECK (\`Duration\` > 0)
        `);

        await queryRunner.query(`
        ALTER TABLE \`TrainingRecommendation\`
        ADD CONSTRAINT \`CHK_TrainingRecommendation_Status\`
        CHECK (
            \`Status\` IN ('Pending', 'In Progress', 'Completed'))
        `);

        await queryRunner.query(`
        ALTER TABLE \`UserAccount\`
        ADD CONSTRAINT \`CHK_UserAccount_Role\`
        CHECK (\`Role\` IN ('Employee', 'HR', 'Admin'))
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`Employee\` DROP FOREIGN KEY \`FK_9943f281ea61fad2cb9ede3b78e\``);
        await queryRunner.query(`ALTER TABLE \`UserAccount\` DROP FOREIGN KEY \`FK_262d155205f72614fc893458f0a\``);
        await queryRunner.query(`ALTER TABLE \`PositionSkill\` DROP FOREIGN KEY \`FK_2147d1f4a7640d90d0aaeba7173\``);
        await queryRunner.query(`ALTER TABLE \`PositionSkill\` DROP FOREIGN KEY \`FK_857159886447a21b1f34afd8fec\``);
        await queryRunner.query(`ALTER TABLE \`TrainingSkill\` DROP FOREIGN KEY \`FK_2aed63d3fb5766eed4ca1c53d06\``);
        await queryRunner.query(`ALTER TABLE \`TrainingSkill\` DROP FOREIGN KEY \`FK_27d01c1632ef4908171a596f823\``);
        await queryRunner.query(`ALTER TABLE \`TrainingRecommendation\` DROP FOREIGN KEY \`FK_ff350b671621520156fa2480202\``);
        await queryRunner.query(`ALTER TABLE \`TrainingRecommendation\` DROP FOREIGN KEY \`FK_57b84fd382422435cd7ac5a9706\``);
        await queryRunner.query(`ALTER TABLE \`SkillAssessment\` DROP FOREIGN KEY \`FK_8d061799661479cee99607bb250\``);
        await queryRunner.query(`ALTER TABLE \`SkillAssessment\` DROP FOREIGN KEY \`FK_ce87c4dddc60482c2ab1616980d\``);
        await queryRunner.query(`DROP INDEX \`IDX_d5fdd84484b5a5d60a50a004a0\` ON \`Employee\``);
        await queryRunner.query(`DROP TABLE \`Employee\``);
        await queryRunner.query(`DROP INDEX \`REL_262d155205f72614fc893458f0\` ON \`UserAccount\``);
        await queryRunner.query(`DROP INDEX \`IDX_262d155205f72614fc893458f0\` ON \`UserAccount\``);
        await queryRunner.query(`DROP TABLE \`UserAccount\``);
        await queryRunner.query(`DROP TABLE \`Position\``);
        await queryRunner.query(`DROP INDEX \`UQ_PositionSkill_Position_Skill\` ON \`PositionSkill\``);
        await queryRunner.query(`DROP TABLE \`PositionSkill\``);
        await queryRunner.query(`DROP INDEX \`IDX_ac846e8860b8b876a902f5d880\` ON \`Skill\``);
        await queryRunner.query(`DROP TABLE \`Skill\``);
        await queryRunner.query(`DROP INDEX \`UQ_TrainingSkill_Training_Skill\` ON \`TrainingSkill\``);
        await queryRunner.query(`DROP TABLE \`TrainingSkill\``);
        await queryRunner.query(`DROP TABLE \`TrainingProgram\``);
        await queryRunner.query(`DROP TABLE \`TrainingRecommendation\``);
        await queryRunner.query(`DROP TABLE \`SkillAssessment\``);
    }

}
