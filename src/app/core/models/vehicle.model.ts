import { Mine } from './mine.model';

export interface Vehicle {
    id?: number;
    vehicleNumber: string;
    vehicleType: string;
    capacity?: number;
    capacityTonnage?: number; // Backend field name
    model: string;
    makeYear: number;
    year?: number; // Backend field name
    isActive?: boolean;
    mine?: Mine;
    rcNumber?: string;
    permitNumber?: string;
    rcDocumentPath?: string;
    pollutionCertificatePath?: string;
    pollutionUploadedAt?: string;  // ISO date — tracked for 6-month renewal
    taxTokenPath?: string;
    taxUploadedAt?: string;        // ISO date — tracked for 6-month renewal
    insurancePolicyPath?: string;
    permitDocumentPath?: string;
}

export const VEHICLE_TYPES = [
    'Truck',
    'Dumper',
    'Excavator',
    'Loader',
    'Tanker',
    'Bus',
    'Car',
    'Jeep'
];
