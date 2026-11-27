import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Employee } from '../../entities/employee.entity';
import { Position } from '../../entities/position.entity';

import { AuthModule } from '../auth/auth.module';

import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      Employee,
      Position,
    ]),
  ],
  controllers: [EmployeesController],
  providers: [EmployeesService],
  exports: [EmployeesService],
})
export class EmployeesModule {}
