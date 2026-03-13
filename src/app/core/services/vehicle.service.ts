import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle.model';

@Injectable({
    providedIn: 'root'
})
export class VehicleService {
    private apiUrl = 'http://localhost:8080/api/vehicles';

    constructor(private http: HttpClient) { }

    getAllVehicles(): Observable<Vehicle[]> {
        return this.http.get<Vehicle[]>(this.apiUrl);
    }

    getVehiclesByMine(mineId: number): Observable<Vehicle[]> {
        return this.http.get<Vehicle[]>(`${this.apiUrl}/mine/${mineId}`);
    }

    registerVehicle(formData: FormData, mineId: number): Observable<Vehicle> {
        return this.http.post<Vehicle>(`${this.apiUrl}?mineId=${mineId}`, formData);
    }

    getVehicleById(id: number): Observable<Vehicle> {
        return this.http.get<Vehicle>(`${this.apiUrl}/${id}`);
    }

    deleteVehicle(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    updateVehicle(id: number, formData: FormData, mineId: number): Observable<Vehicle> {
        return this.http.put<Vehicle>(`${this.apiUrl}/${id}?mineId=${mineId}`, formData);
    }
}
