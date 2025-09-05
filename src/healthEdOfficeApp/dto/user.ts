export class User {
    userId: number;
    email?: string;
    phone?: string;
    password?: string;
    role: string;
    otpHash?: string;
    otpSentAt?: Date;
    otpExpiresAt?:Date;
    otpAttempts:number;
    otpLockedUntil?: Date;
    lastOtpVerified?: Date
    emailVerified: boolean;
    verificationToken?: string;
    verificationTokenExpiresAt?: Date;
    resetToken?: string;
    resetTokenExpiresAt?: Date;
    optOutReminders: boolean;
    pwdAttempts: number;
    pwdLockedUntil?: Date;
    patientId?: number;
    providerId?: number;
    coordinatorId?: number;
}