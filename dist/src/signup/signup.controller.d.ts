import { SignupService } from './signup.service';
import { CreateSignupDto } from './create-signup.dto';
export declare class SignupController {
    private readonly signupService;
    constructor(signupService: SignupService);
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
