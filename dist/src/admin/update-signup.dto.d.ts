export declare enum SignupStatusDto {
    PENDING = "PENDING",
    ACTIVE = "ACTIVE",
    SUSPENDED = "SUSPENDED",
    CANCELLED = "CANCELLED"
}
export declare class UpdateSignupDto {
    status?: SignupStatusDto;
    paid?: boolean;
}
