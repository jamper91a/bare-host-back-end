export declare class EmailService {
    private readonly logger;
    private transporter;
    constructor();
    sendSignupNotification(data: {
        fullName: string;
        email: string;
        company?: string;
        domain?: string;
        notes?: string;
        package: string;
    }): Promise<void>;
}
