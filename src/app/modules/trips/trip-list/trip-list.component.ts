import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TripService } from '../../../core/services/trip.service';
import { Trip } from '../../../core/models/trip.model';

@Component({
    selector: 'app-trip-list',
    templateUrl: './trip-list.component.html',
    styleUrls: ['./trip-list.component.css']
})
export class TripListComponent implements OnInit {
    trips: Trip[] = [];
    displayedColumns: string[] = [
        'ticketNumber', 'tripDate', 'vehicle', 'supplier',
        'material', 'transporter', 'destination',
        'tareWeight', 'grossWeight', 'netWeight',
        'actions'
    ];

    constructor(
        private tripService: TripService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadTrips();
    }

    loadTrips(): void {
        this.tripService.getAllTrips().subscribe(data => {
            this.trips = data;
        });
    }

    editTrip(trip: Trip): void {
        this.router.navigate(['/trips/edit', trip.id]);
    }

    deleteTrip(trip: Trip): void {
        if (confirm(`Are you sure you want to delete trip #${trip.id}?`)) {
            this.tripService.deleteTrip(trip.id!).subscribe({
                next: () => this.loadTrips(),
                error: (err) => alert('Error deleting trip: ' + err.message)
            });
        }
    }
}
