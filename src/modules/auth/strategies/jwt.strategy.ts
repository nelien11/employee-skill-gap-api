import { Injectable, UnauthorizedException } from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { UserRole } from '../../../entities/user-account.entity';

import {
  AuthenticatedUser,
  JwtPayload,
} from '../interfaces/authenticated-user.interface';

const VALID_ROLES: UserRole[] = [
  'Employee',
  'HR',
  'Admin',
];

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    });
  }

  validate(payload: JwtPayload): AuthenticatedUser {
    if (
      !Number.isInteger(payload.sub) ||
      !Number.isInteger(payload.employeeId) ||
      typeof payload.email !== 'string' ||
      !VALID_ROLES.includes(payload.role)
    ) {
      throw new UnauthorizedException('Invalid token.');
    }

    return {
      userId: payload.sub,
      employeeId: payload.employeeId,
      email: payload.email,
      role: payload.role,
    };
  }
}
