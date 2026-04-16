import { PrismaService } from '../prisma/prisma.service';
import { EmailService } from '../email/email.service';
import { CreateSignupDto } from './create-signup.dto';
export declare class SignupService {
    private readonly prisma;
    private readonly email;
    constructor(prisma: PrismaService, email: EmailService);
    create(dto: CreateSignupDto): Promise<{
        fullName: string;
        email: string;
        package: import("@prisma/client").$Enums.Package;
        company: string | null;
        domain: string | null;
        notes: string | null;
        id: string;
        status: import("@prisma/client").$Enums.SignupStatus;
        paid: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
