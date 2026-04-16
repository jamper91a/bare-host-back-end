import { AdminService } from './admin.service';
import { UpdateSignupDto } from './update-signup.dto';
declare class LoginDto {
    username: string;
    password: string;
}
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    login(dto: LoginDto): Promise<{
        token: string;
    }>;
    listSignups(): Promise<{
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
    }[]>;
    updateSignup(id: string, dto: UpdateSignupDto): Promise<{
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
    deleteSignup(id: string): Promise<void>;
}
export {};
