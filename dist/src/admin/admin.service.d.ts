import { OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { SignupStatus } from '@prisma/client';
export declare class AdminService implements OnModuleInit {
    private readonly prisma;
    private readonly jwt;
    constructor(prisma: PrismaService, jwt: JwtService);
    onModuleInit(): Promise<void>;
    login(username: string, password: string): Promise<{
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
    updateSignup(id: string, patch: {
        status?: SignupStatus;
        paid?: boolean;
    }): Promise<{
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
