import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { SignupService } from './signup.service';
import { CreateSignupDto } from './create-signup.dto';

@Controller('signup')
export class SignupController {
  constructor(private readonly signupService: SignupService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateSignupDto) {
    return this.signupService.create(dto);
  }
}
