import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Employee } from '../../entities/employee.entity';
import { Position } from '../../entities/position.entity';

import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,

    @InjectRepository(Position)
    private readonly positionRepository: Repository<Position>,
  ) {}

  // GET: Retrieve all employees
  async findAll(): Promise<Employee[]> {
    return this.employeeRepository.find({
      relations: {
        position: true,
      },
      order: {
        employeeId: 'ASC',
      },
    });
  }

  // GET: Retrieve employee by ID
  async findOne(id: number): Promise<Employee> {
    const employee = await this.employeeRepository.findOne({
      where: {
        employeeId: id,
      },
      relations: {
        position: true,
      },
    });

    if (!employee) {
      throw new NotFoundException('Employee not found.');
    }

    return employee;
  }

  // POST: Create employee
  async create(dto: CreateEmployeeDto): Promise<Employee> {
    await this.checkPosition(dto.positionId);
    await this.checkEmail(dto.email);

    const employee = this.employeeRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      positionId: dto.positionId,
    });

    return this.employeeRepository.save(employee);
  }

  // PUT: Replace employee details
  async replace(
    id: number,
    dto: CreateEmployeeDto,
  ): Promise<Employee> {
    const employee = await this.findOne(id);

    await this.checkPosition(dto.positionId);
    await this.checkEmail(dto.email, id);

    employee.fullName = dto.fullName;
    employee.email = dto.email;
    employee.positionId = dto.positionId;

    return this.employeeRepository.save(employee);
  }

  // PATCH: Update selected employee details
  async update(
    id: number,
    dto: UpdateEmployeeDto,
  ): Promise<Employee> {
    const employee = await this.findOne(id);

    if (Object.keys(dto).length === 0) {
      throw new BadRequestException(
        'Provide at least one field to update.',
      );
    }

    if (dto.positionId !== undefined) {
      await this.checkPosition(dto.positionId);
    }

    if (dto.email !== undefined) {
      await this.checkEmail(dto.email, id);
    }

    Object.assign(employee, dto);

    return this.employeeRepository.save(employee);
  }

  // DELETE: Remove employee
  async remove(id: number): Promise<void> {
    const employee = await this.findOne(id);

    try {
      await this.employeeRepository.remove(employee);
    } catch (error: unknown) {
      const code = this.getDriverErrorCode(error);

      if (
        code === 'ER_ROW_IS_REFERENCED_2' ||
        code === 'ER_ROW_IS_REFERENCED'
      ) {
        throw new ConflictException(
          'Employee has related records and cannot be deleted.',
        );
      }

      throw error;
    }
  }

  // Check if position exists
  private async checkPosition(id: number): Promise<void> {
    const position = await this.positionRepository.findOneBy({
      positionId: id,
    });

    if (!position) {
      throw new NotFoundException('Position not found.');
    }
  }

  // Check for duplicate email
  private async checkEmail(
    email: string,
    currentEmployeeId?: number,
  ): Promise<void> {
    const existing = await this.employeeRepository.findOneBy({
      email,
    });

    if (
      existing &&
      existing.employeeId !== currentEmployeeId
    ) {
      throw new ConflictException('Email already exists.');
    }
  }

  // Get MySQL driver error code
  private getDriverErrorCode(
    error: unknown,
  ): string | undefined {
    if (typeof error !== 'object' || error === null) {
      return undefined;
    }

    const driverError = (
      error as {
        driverError?: {
          code?: string;
        };
      }
    ).driverError;

    return driverError?.code;
  }
}
