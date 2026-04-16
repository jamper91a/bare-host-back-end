import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EmailService } from '../email/email.service';
import { CreateSignupDto } from './create-signup.dto';

@Injectable()
export class SignupService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly email: EmailService,
  ) {}

  async create(dto: CreateSignupDto) {
    const existing = await this.prisma.signup.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('An account with this email already exists.');
    }

    const signup = await this.prisma.signup.create({
      data: {
        fullName: dto.fullName,
        email: dto.email,
        package: dto.package,
        company: dto.company,
        domain: dto.domain,
        notes: dto.notes,
      },
    });

    // Fire-and-forget email notification
    this.email.sendSignupNotification({
      fullName: signup.fullName,
      email: signup.email,
      company: signup.company ?? undefined,
      domain: signup.domain ?? undefined,
      notes: signup.notes ?? undefined,
      package: signup.package,
    });

    return signup;
  }
}
