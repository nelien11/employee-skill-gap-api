import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';

import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';

import { UserAccount } from '../../entities/user-account.entity';

import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './interfaces/authenticated-user.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserAccount)
    private readonly userRepository: Repository<UserAccount>,

    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const account = await this.userRepository
      .createQueryBuilder('account')
      .innerJoinAndSelect('account.employee', 'employee')
      .addSelect('account.passwordHash')
      .where('LOWER(employee.email) = :email', {
        email: dto.email.toLowerCase(),
      })
      .getOne();

    if (!account) {
      throw new UnauthorizedException(
        'Invalid email or password.',
      );
    }

    const passwordMatches = await bcrypt.compare(
      dto.password,
      account.passwordHash,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException(
        'Invalid email or password.',
      );
    }

    const payload: JwtPayload = {
      sub: account.userId,
      employeeId: account.employeeId,
      email: account.employee.email,
      role: account.role,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      tokenType: 'Bearer',
      expiresIn: 3600,
      user: {
        employeeId: account.employee.employeeId,
        fullName: account.employee.fullName,
        email: account.employee.email,
        role: account.role,
      },
    };
  }
}
