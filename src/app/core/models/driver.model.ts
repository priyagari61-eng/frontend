import { Mine } from './mine.model';
import { Vehicle } from './vehicle.model';

export interface Driver {
    id?: number;
    user?: any; // Simplified for now
    fullName: string;
    licenseNumber: string;
    licenseExpiry: string;
    experienceYears: number;
    photoUrl?: string;
    aadharNumber: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    isActive?: boolean;
    mine?: Mine;
    vehicle?: Vehicle;
}

