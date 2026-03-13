import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IncentiveService, DriverIncentive } from '../../../core/services/incentive.service';
import { DriverService } from '../../../core/services/driver.service';
import { VehicleService } from '../../../core/services/vehicle.service';
import { TripService } from '../../../core/services/trip.service';
import { Driver } from '../../../core/models/driver.model';
import { Vehicle } from '../../../core/models/vehicle.model';
import { Trip } from '../../../core/models/trip.model';

@Component({
    selector: 'app-incentive-dashboard',
    templateUrl: './incentive-dashboard.component.html',
    styleUrls: ['./incentive-dashboard.component.css']
})
export class IncentiveDashboardComponent implements OnInit {
    filterForm: FormGroup;
    addForm: FormGroup;

    vehicles: Vehicle[] = [];
    drivers: Driver[] = [];
    incentives: DriverIncentive[] = [];

    // State for Add panel
    tripsForDay: Trip[] = [];
    detectedDriver: Driver | null = null;  // Driver identified from vehicle's trips
    tripsLoaded = false;
    loadingTrips = false;

    loading = false;
    saving = false;
    searched = false;
    showAddForm = false;

    displayedColumns: string[] = ['date', 'driver', 'mine', 'trips', 'target', 'extra', 'amount', 'status'];
    tripColumns: string[] = ['no', 'ticketNumber', 'supplier', 'tonnage', 'tripStatus'];

    constructor(
        private fb: FormBuilder,
        private incentiveService: IncentiveService,
        private driverService: DriverService,
        private vehicleService: VehicleService,
        private tripService: TripService
    ) {
        const today = new Date();
        const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

        this.filterForm = this.fb.group({
            driverId: [''],
            startDate: [firstDay.toISOString().split('T')[0], Validators.required],
            endDate: [today.toISOString().split('T')[0], Validators.required]
        });

        this.addForm = this.fb.group({
            vehicleId: ['', Validators.required],
            date: [today.toISOString().split('T')[0], Validators.required],
            amount: ['', [Validators.required, Validators.min(1)]]
        });
    }

    ngOnInit(): void {
        this.vehicleService.getAllVehicles().subscribe(data => this.vehicles = data);
        this.driverService.getAllDrivers().subscribe(data => this.drivers = data);
        this.search();
    }

    /** Called from template on vehicle selection or date change */
    onAddFormFieldChange() {
        const vehicleId = this.addForm.get('vehicleId')?.value;
        const date = this.addForm.get('date')?.value;

        if (!vehicleId || !date) {
            this.tripsForDay = [];
            this.detectedDriver = null;
            this.tripsLoaded = false;
            return;
        }

        this.loadingTrips = true;
        this.tripsLoaded = false;
        this.detectedDriver = null;

        this.tripService.getTripsByVehicleAndDate(+vehicleId, date).subscribe({
            next: (trips) => {
                this.tripsForDay = trips;
                this.loadingTrips = false;
                this.tripsLoaded = true;

                // Auto-detect driver from the first trip that has one assigned
                const tripWithDriver = trips.find(t => t.driver?.id);
                this.detectedDriver = tripWithDriver?.driver ?? null;
            },
            error: () => {
                this.tripsForDay = [];
                this.detectedDriver = null;
                this.loadingTrips = false;
                this.tripsLoaded = true;
            }
        });
    }

    toggleAddForm() {
        this.showAddForm = !this.showAddForm;
        if (!this.showAddForm) {
            this.tripsForDay = [];
            this.detectedDriver = null;
            this.tripsLoaded = false;
        }
    }

    search() {
        if (this.filterForm.invalid) return;
        const { driverId, startDate, endDate } = this.filterForm.value;
        this.loading = true;
        this.searched = true;

        const obs$ = driverId
            ? this.incentiveService.getForDriver(+driverId, startDate, endDate)
            : this.incentiveService.getAll(startDate, endDate);

        obs$.subscribe({
            next: data => { this.incentives = data; this.loading = false; },
            error: () => { this.incentives = []; this.loading = false; }
        });
    }

    submitAdd() {
        if (this.addForm.invalid || !this.detectedDriver?.id) return;
        const { date, amount } = this.addForm.value;
        this.saving = true;

        this.incentiveService.createManual(this.detectedDriver.id!, date, +amount).subscribe({
            next: () => {
                this.saving = false;
                this.showAddForm = false;
                this.tripsForDay = [];
                this.detectedDriver = null;
                this.tripsLoaded = false;
                this.addForm.patchValue({ vehicleId: '', amount: '' });
                this.search();
            },
            error: (err) => {
                this.saving = false;
                alert('Error saving incentive: ' + err.message);
            }
        });
    }

    togglePaid(item: DriverIncentive) {
        this.incentiveService.markPaid(item.id, !item.paid).subscribe(updated => {
            const idx = this.incentives.findIndex(i => i.id === updated.id);
            if (idx !== -1) this.incentives[idx] = updated;
            this.incentives = [...this.incentives];
        });
    }

    get totalIncentive(): number { return this.incentives.reduce((s, i) => s + i.incentiveAmount, 0); }
    get totalPaid(): number { return this.incentives.filter(i => i.paid).reduce((s, i) => s + i.incentiveAmount, 0); }
    get totalPending(): number { return this.totalIncentive - this.totalPaid; }
}
