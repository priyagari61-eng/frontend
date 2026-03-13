import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DriverIncentive {
    id: number;
    driver: {
        id: number;
        fullName: string;
        licenseNumber: string;
        mine?: { mineName: string };
    };
    date: string;
    totalTrips: number;
    targetTrips: number;
    extraTrips: number;
    incentiveAmount: number;
    paid: boolean;
}

@Injectable({ providedIn: 'root' })
export class IncentiveService {
    private base = 'http://localhost:8080/api/incentives';

    constructor(private http: HttpClient) { }

    /** All drivers within a date range */
    getAll(startDate: string, endDate: string): Observable<DriverIncentive[]> {
        const params = new HttpParams().set('startDate', startDate).set('endDate', endDate);
        return this.http.get<DriverIncentive[]>(`${this.base}/all`, { params });
    }

    /** Single driver within a date range */
    getForDriver(driverId: number, startDate: string, endDate: string): Observable<DriverIncentive[]> {
        const params = new HttpParams().set('startDate', startDate).set('endDate', endDate);
        return this.http.get<DriverIncentive[]>(`${this.base}/driver/${driverId}`, { params });
    }

    /** Toggle paid status */
    markPaid(id: number, paid: boolean): Observable<DriverIncentive> {
        const params = new HttpParams().set('paid', String(paid));
        return this.http.patch<DriverIncentive>(`${this.base}/${id}/paid`, null, { params });
    }

    /** Manually create an incentive record */
    createManual(driverId: number, date: string, amount: number): Observable<DriverIncentive> {
        return this.http.post<DriverIncentive>(this.base, { driverId, date, amount });
    }
}
