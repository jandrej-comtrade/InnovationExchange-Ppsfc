import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

export interface Auth0User {
  sub: string;
  email: string;
  name: string;
  role: string;
  email_verified: boolean;
  app_metadata?: {
    roles?: string[];
  };
}

@Injectable()
export class Auth0Service {
  private readonly domain: string;
  private readonly clientId: string;
  private readonly clientSecret: string;
  private readonly audience: string;

  constructor(private readonly configService: ConfigService) {
    this.domain = this.configService.get<string>('AUTH0_DOMAIN');
    this.clientId = this.configService.get<string>('AUTH0_CLIENT_ID');
    this.clientSecret = this.configService.get<string>('AUTH0_CLIENT_SECRET');
    this.audience = this.configService.get<string>('AUTH0_AUDIENCE');
  }

  async verifyToken(token: string): Promise<Auth0User> {
    try {
      const response = await axios.get(`https://${this.domain}/userinfo`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const user = response.data;
      
      // Extract role from app_metadata or default to 'client'
      const role = user.app_metadata?.roles?.[0] || 'client';

      return {
        sub: user.sub,
        email: user.email,
        name: user.name,
        role,
        email_verified: user.email_verified,
        app_metadata: user.app_metadata,
      };
    } catch (error) {
      throw new HttpException(
        'Invalid or expired token',
        HttpStatus.UNAUTHORIZED,
      );
    }
  }

  async getManagementToken(): Promise<string> {
    try {
      const response = await axios.post(`https://${this.domain}/oauth/token`, {
        client_id: this.clientId,
        client_secret: this.clientSecret,
        audience: `https://${this.domain}/api/v2/`,
        grant_type: 'client_credentials',
      });

      return response.data.access_token;
    } catch (error) {
      throw new HttpException(
        'Failed to get management token',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getUserRoles(userId: string): Promise<string[]> {
    try {
      const managementToken = await this.getManagementToken();
      
      const response = await axios.get(
        `https://${this.domain}/api/v2/users/${userId}/roles`,
        {
          headers: {
            Authorization: `Bearer ${managementToken}`,
          },
        },
      );

      return response.data.map((role: any) => role.name);
    } catch (error) {
      return [];
    }
  }

  async assignRoleToUser(userId: string, roleId: string): Promise<void> {
    try {
      const managementToken = await this.getManagementToken();
      
      await axios.post(
        `https://${this.domain}/api/v2/users/${userId}/roles`,
        {
          roles: [roleId],
        },
        {
          headers: {
            Authorization: `Bearer ${managementToken}`,
            'Content-Type': 'application/json',
          },
        },
      );
    } catch (error) {
      throw new HttpException(
        'Failed to assign role to user',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async createUser(userData: {
    email: string;
    password: string;
    name: string;
    role: string;
  }): Promise<Auth0User> {
    try {
      const managementToken = await this.getManagementToken();
      
      const response = await axios.post(
        `https://${this.domain}/api/v2/users`,
        {
          connection: 'Username-Password-Authentication',
          email: userData.email,
          password: userData.password,
          name: userData.name,
          app_metadata: {
            roles: [userData.role],
          },
        },
        {
          headers: {
            Authorization: `Bearer ${managementToken}`,
            'Content-Type': 'application/json',
          },
        },
      );

      return {
        sub: response.data.user_id,
        email: response.data.email,
        name: response.data.name,
        role: userData.role,
        email_verified: response.data.email_verified,
        app_metadata: response.data.app_metadata,
      };
    } catch (error) {
      throw new HttpException(
        'Failed to create user',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}






