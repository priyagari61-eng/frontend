import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TripService } from '../../core/services/trip.service';
import { DailySummary } from '../../core/models/trip.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: any = {
    totalTrips: 0,
    totalTonnage: 0,
    activeVehicles: 0,
    activeDrivers: 0,
    pendingApprovals: 0
  };

  dailySummary: DailySummary[] = [];
  todaySummary: DailySummary | null = null;
  selectedDays: number = 7;

  constructor(
    private http: HttpClient,
    private tripService: TripService
  ) { }

  ngOnInit(): void {
    this.loadStats();
    this.loadDailySummary();
  }

  loadStats(): void {
    this.http.get('http://localhost:8080/api/dashboard/stats').subscribe(
      (data: any) => this.stats = data,
      error => console.error('Error fetching stats', error)
    );
  }

  loadDailySummary(): void {
    this.tripService.getDailySummary(this.selectedDays).subscribe(
      (data: DailySummary[]) => {
        this.dailySummary = data;
        // Today's summary is the last item in the list
        if (data.length > 0) {
          this.todaySummary = data[data.length - 1];
        }
      },
      error => console.error('Error fetching daily summary', error)
    );
  }

  onDaysChange(): void {
    this.loadDailySummary();
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: '2-digit',
      month: 'short'
    });
  }
}
