import { Driver } from './driver.model';
import { Vehicle } from './vehicle.model';

export interface Trip {
    id?: number;
    tripDate: string; // ISO Date string
    vehicle?: Vehicle;
    driver?: Driver;
    tonnage: number;
    startLocation: string;
    endLocation: string;
    tripStatus?: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
    notes?: string;
    // OCR Fields
    ticketNumber?: string;
    supplier?: string;
    material?: string;
    grossWeight?: number;
    tareWeight?: number;
    grossTime?: string;
    tareTime?: string;
    grossDate?: string;
    tareDate?: string;
    transporter?: string;
}

export interface DriverIncentive {
    id?: number;
    date: string;
    driver?: Driver;
    totalTrips: number;
    targetTrips: number;
    extraTrips: number;
    incentiveAmount: number;
}

export interface DailySummary {
    operationalDate: string;
    totalTrips: number;
    totalNetWeight: number;
}
