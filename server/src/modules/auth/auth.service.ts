import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  async validateUser(username: string, password: string) {
    const expectedPassword = process.env.AUTH_PASSWORD || 'admin123';
    const expectedUsername = process.env.AUTH_USERNAME || 'admin';

    if (!expectedPassword) {
      throw new Error('AUTH_PASSWORD is not set');
    }

    const isValid = username === expectedUsername && password === expectedPassword;
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return { id: 1, username };
  }
}
