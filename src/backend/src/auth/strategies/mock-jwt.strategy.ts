import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class MockJwtStrategy extends PassportStrategy(Strategy, 'mock-jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: true,
      secretOrKey: 'mock-secret',
    });
  }

  async validate(payload: any) {
    // For development, return a mock user
    return {
      id: 'mock-user-id',
      email: 'advisor@example.com',
      role: 'advisor',
      sub: 'mock-user-id',
    };
  }
}





