import { UnauthorizedException } from '../../exceptions/unauthorized.exception';
import { UserService } from '../users/users.service';
import { LoginDTO } from './auth.dtos';
import jwt, { SignOptions } from 'jsonwebtoken';
import argon2 from 'argon2';

export class AuthService {
  constructor(private readonly userService: UserService) {}

  async signIn(dto: LoginDTO) {
    const existingUser = await this.userService.findByEmail(dto.email);

    if (!existingUser) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValidPassword = await argon2.verify(
      existingUser.passwordHash,
      dto.password,
    );

    if (!isValidPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: existingUser.id,
      email: existingUser.email,
    };

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: process.env.JWT_EXPIRES_IN! as SignOptions['expiresIn'],
    });

    return accessToken;
  }
}
