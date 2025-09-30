import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class MockJwtAuthGuard extends AuthGuard('mock-jwt') {
  canActivate(context: ExecutionContext) {
    // For development, always allow access and set mock user
    const request = context.switchToHttp().getRequest();
    request.user = {
      id: 'mock-user-id',
      email: 'advisor@example.com',
      role: 'advisor',
      sub: 'mock-user-id',
    };
    return true;
  }
}
