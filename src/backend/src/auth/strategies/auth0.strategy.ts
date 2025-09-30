import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-auth0';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';

@Injectable()
export class Auth0Strategy extends PassportStrategy(Strategy, 'auth0') {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {
    super({
      domain: configService.get<string>('AUTH0_DOMAIN'),
      clientID: configService.get<string>('AUTH0_CLIENT_ID'),
      clientSecret: configService.get<string>('AUTH0_CLIENT_SECRET'),
      callbackURL: configService.get<string>('AUTH0_CALLBACK_URL'),
      audience: configService.get<string>('AUTH0_AUDIENCE'),
      scope: 'openid email profile',
    });
  }

  async validate(accessToken: string, refreshToken: string, extraParams: any, profile: any) {
    try {
      const user = await this.authService.validateAuth0Token(accessToken);
      if (!user) {
        throw new UnauthorizedException('Invalid Auth0 token');
      }
      return user;
    } catch (error) {
      throw new UnauthorizedException('Invalid Auth0 token');
    }
  }
}






