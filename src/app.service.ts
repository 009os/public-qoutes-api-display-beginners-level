import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Welcome to Public Quotes API! Visit /api for Swagger documentation.';
  }
}
