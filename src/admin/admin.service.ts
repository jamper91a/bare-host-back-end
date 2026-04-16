import {
  Injectable,
  NotFoundException,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { SignupStatus } from '@prisma/client';

@Injectable()
export class AdminService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  /** Bootstrap default admin on first run */
  async onModuleInit() {
    const username = process.env.ADMIN_USERNAME ?? 'admin';
    const password = process.env.ADMIN_PASSWORD ?? 'changeme123';

    const existing = await this.prisma.admin.findUnique({ where: { username } });
    if (!existing) {
      const passwordHash = await bcrypt.hash(password, 12);
      await this.prisma.admin.create({ data: { username, passwordHash } });
    }
  }

  async login(username: string, password: string) {
    const admin = await this.prisma.admin.findUnique({ where: { username } });
    if (!admin) throw new UnauthorizedException('Invalid credentials.');

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) throw new UnauthorizedException('Invalid credentials.');

    const token = this.jwt.sign({ sub: admin.id, username: admin.username });
    return { token };
  }

  async listSignups() {
    return this.prisma.signup.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateSignup(id: string, patch: { status?: SignupStatus; paid?: boolean }) {
    const existing = await this.prisma.signup.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Signup not found.');
    return this.prisma.signup.update({ where: { id }, data: patch });
  }

  async deleteSignup(id: string) {
    const existing = await this.prisma.signup.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Signup not found.');
    await this.prisma.signup.delete({ where: { id } });
  }
}
