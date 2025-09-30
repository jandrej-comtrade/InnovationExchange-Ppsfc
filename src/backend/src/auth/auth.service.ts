import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Auth0Service } from './auth0.service';

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

export interface AuthResult {
  access_token: string;
  refresh_token?: string;
  user: {
    id: string;
    email: string;
    role: string;
    name: string;
  };
}

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly auth0Service: Auth0Service,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    // This would typically validate against your user database
    // For now, we'll use Auth0 for authentication
    throw new UnauthorizedException('Use Auth0 for authentication');
  }

  async login(user: any): Promise<AuthResult> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const access_token = this.jwtService.sign(payload);
    const refresh_token = this.jwtService.sign(payload, {
      expiresIn: this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN', '7d'),
    });

    return {
      access_token,
      refresh_token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      },
    };
  }

  async validateJwtPayload(payload: JwtPayload): Promise<any> {
    // Validate the JWT payload and return user information
    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }

  async refreshToken(refreshToken: string): Promise<AuthResult> {
    try {
      const payload = this.jwtService.verify(refreshToken);
      const user = await this.validateJwtPayload(payload);
      return this.login(user);
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async validateAuth0Token(token: string): Promise<any> {
    try {
      return await this.auth0Service.verifyToken(token);
    } catch (error) {
      throw new UnauthorizedException('Invalid Auth0 token');
    }
  }

  async createClientSessionToken(clientId: string, email: string): Promise<string> {
    const payload = {
      sub: clientId,
      email,
      role: 'client',
      type: 'client_session',
    };

    return this.jwtService.sign(payload, {
      expiresIn: '15m', // Short-lived for security
    });
  }

  async validateClientSessionToken(token: string): Promise<any> {
    try {
      const payload = this.jwtService.verify(token);
      if (payload.type !== 'client_session') {
        throw new UnauthorizedException('Invalid token type');
      }
      return payload;
    } catch (error) {
      throw new UnauthorizedException('Invalid client session token');
    }
  }
}






