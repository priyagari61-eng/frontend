import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Driver } from '../models/driver.model';

@Injectable({
    providedIn: 'root'
})
export class DriverService {
    private apiUrl = 'http://localhost:8080/api/drivers';

    constructor(private http: HttpClient) { }

    getAllDrivers(): Observable<Driver[]> {
        return this.http.get<Driver[]>(this.apiUrl);
    }

    getDriversByMine(mineId: number): Observable<Driver[]> {
        return this.http.get<Driver[]>(`${this.apiUrl}/mine/${mineId}`);
    }

    registerDriver(driver: Driver, username: string, mineId: number, vehicleId?: number): Observable<Driver> {
        let url = `${this.apiUrl}?username=${username}&mineId=${mineId}`;
        if (vehicleId) url += `&vehicleId=${vehicleId}`;
        return this.http.post<Driver>(url, driver);
    }

    getDriverById(id: number): Observable<Driver> {
        return this.http.get<Driver>(`${this.apiUrl}/${id}`);
    }

    updateDriver(id: number, driverData: any, mineId: number, vehicleId?: number): Observable<Driver> {
        let url = `${this.apiUrl}/${id}?mineId=${mineId}`;
        if (vehicleId) url += `&vehicleId=${vehicleId}`;
        return this.http.put<Driver>(url, driverData);
    }

    deleteDriver(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
