
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Employee } from './employee.entity';

export type UserRole = 'Employee' | 'HR' | 'Admin';

@Entity({ name: 'UserAccount' })
export class UserAccount {
  @PrimaryGeneratedColumn({
    name: 'UserID',
    type: 'int',
  })
  userId!: number;

  @Column({
    name: 'EmployeeID',
    type: 'int',
    unique: true,
    nullable: false,
  })
  employeeId!: number;

  @OneToOne(
    () => Employee,
    (employee) => employee.userAccount,
    {
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({
    name: 'EmployeeID',
    referencedColumnName: 'employeeId',
  })
  employee!: Employee;

  @Column({
    name: 'PasswordHash',
    type: 'varchar',
    length: 255,
    nullable: false,
    select: false,
  })
  passwordHash!: string;

  @Column({
    name: 'Role',
    type: 'varchar',
    length: 20,
    nullable: false,
  })
  role!: UserRole;
}
