import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { DrizzleService } from '../db/drizzle.service';
 

@Module({
  controllers: [AuthController],
  providers: [AuthService, DrizzleService],
})
export class AuthModule {}
