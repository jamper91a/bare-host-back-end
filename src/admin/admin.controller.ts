import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AdminService } from './admin.service';
import { UpdateSignupDto } from './update-signup.dto';
import { SignupStatus } from '@prisma/client';

import { IsString } from 'class-validator';

class LoginDto {
  @IsString()
  username: string;

  @IsString()
  password: string;
}

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    return this.adminService.login(dto.username, dto.password);
  }

  @Get('signups')
  @UseGuards(AuthGuard('jwt'))
  listSignups() {
    return this.adminService.listSignups();
  }

  @Patch('signups/:id')
  @UseGuards(AuthGuard('jwt'))
  updateSignup(@Param('id') id: string, @Body() dto: UpdateSignupDto) {
    return this.adminService.updateSignup(id, {
      status: dto.status as SignupStatus | undefined,
      paid: dto.paid,
    });
  }

  @Delete('signups/:id')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteSignup(@Param('id') id: string) {
    return this.adminService.deleteSignup(id);
  }
}
