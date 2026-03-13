import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mine } from '../models/mine.model';

@Injectable({
    providedIn: 'root'
})
export class MineService {
    private apiUrl = 'http://localhost:8080/api/mines';

    constructor(private http: HttpClient) { }

    getAllMines(): Observable<Mine[]> {
        return this.http.get<Mine[]>(this.apiUrl);
    }

    getMineById(id: number): Observable<Mine> {
        return this.http.get<Mine>(`${this.apiUrl}/${id}`);
    }

    createMine(mine: Mine): Observable<Mine> {
        return this.http.post<Mine>(this.apiUrl, mine);
    }

    updateMine(id: number, mine: Mine): Observable<Mine> {
        return this.http.put<Mine>(`${this.apiUrl}/${id}`, mine);
    }

    deleteMine(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
