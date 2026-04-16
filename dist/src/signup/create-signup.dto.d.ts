export declare enum PackageType {
    BASIC = "BASIC",
    MEDIUM = "MEDIUM"
}
export declare class CreateSignupDto {
    fullName: string;
    email: string;
    package: PackageType;
    company?: string;
    domain?: string;
    notes?: string;
}
