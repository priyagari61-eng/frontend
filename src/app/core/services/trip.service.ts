import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip, DriverIncentive, DailySummary } from '../models/trip.model';

@Injectable({
    providedIn: 'root'
})
export class TripService {
    private apiUrl = 'http://localhost:8080/api';

    constructor(private http: HttpClient) { }

    getAllTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(`${this.apiUrl}/trips`);
    }

    createTrip(trip: Trip, driverId: number | null, vehicleId: number): Observable<Trip> {
        let params = new HttpParams().set('vehicleId', vehicleId.toString());
        if (driverId != null) {
            params = params.set('driverId', driverId.toString());
        }
        return this.http.post<Trip>(`${this.apiUrl}/trips`, trip, { params });
    }

    getTripById(id: number): Observable<Trip> {
        return this.http.get<Trip>(`${this.apiUrl}/trips/${id}`);
    }

    updateTrip(id: number, trip: Trip, vehicleId: number): Observable<Trip> {
        let params = new HttpParams().set('vehicleId', vehicleId.toString());
        return this.http.put<Trip>(`${this.apiUrl}/trips/${id}`, trip, { params });
    }

    deleteTrip(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/trips/${id}`);
    }

    /** Trips for a specific driver on a specific date */
    getTripsByDriverAndDate(driverId: number, date: string): Observable<Trip[]> {
        const params = new HttpParams().set('date', date);
        return this.http.get<Trip[]>(`${this.apiUrl}/trips/driver/${driverId}`, { params });
    }

    /** Trips for a specific vehicle on a specific date */
    getTripsByVehicleAndDate(vehicleId: number, date: string): Observable<Trip[]> {
        const params = new HttpParams().set('date', date);
        return this.http.get<Trip[]>(`${this.apiUrl}/trips/vehicle/${vehicleId}`, { params });
    }

    getDriverIncentives(driverId: number, startDate: string, endDate: string): Observable<DriverIncentive[]> {
        return this.http.get<DriverIncentive[]>(`${this.apiUrl}/incentives/driver/${driverId}?startDate=${startDate}&endDate=${endDate}`);
    }

    analyzeSlip(file: File): Observable<any> {
        const formData = new FormData();
        formData.append('file', file);
        return this.http.post<any>(`${this.apiUrl}/trips/analyze`, formData);
    }

    getDailySummary(days: number = 7): Observable<DailySummary[]> {
        return this.http.get<DailySummary[]>(`${this.apiUrl}/dashboard/daily-summary?days=${days}`);
    }
}

