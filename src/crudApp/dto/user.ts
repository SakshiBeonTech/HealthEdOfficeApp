export class User {
    userId: number;
    userName: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    tempToken?:string;
    secretCode?:string;
    isActive: boolean;
    createdDate: Date
    updatedDate: Date
}