import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { SignupModule } from './signup/signup.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [PrismaModule, SignupModule, AdminModule],
})
export class AppModule {}
