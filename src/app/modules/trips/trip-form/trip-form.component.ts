import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TripService } from '../../../core/services/trip.service';
import { VehicleService } from '../../../core/services/vehicle.service';
import { DriverService } from '../../../core/services/driver.service';
import { Vehicle } from '../../../core/models/vehicle.model';
import { Driver } from '../../../core/models/driver.model';

@Component({
    selector: 'app-trip-form',
    templateUrl: './trip-form.component.html',
    styleUrls: ['./trip-form.component.css']
})
export class TripFormComponent implements OnInit {
    tripForm: FormGroup;
    vehicles: Vehicle[] = [];
    drivers: Driver[] = [];
    isEditMode = false;
    tripId: number | null = null;

    constructor(
        private fb: FormBuilder,
        private tripService: TripService,
        private vehicleService: VehicleService,
        private driverService: DriverService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.tripForm = this.fb.group({
            tripDate: [new Date().toISOString().split('T')[0], Validators.required],
            vehicleId: ['', Validators.required],
            driverId: [null], // Optional now
            tonnage: ['', [Validators.required, Validators.min(0)]],
            startLocation: ['Mine Site'], // Default
            endLocation: ['', Validators.required], // Destination
            ticketNumber: [''],
            supplier: [''],
            transporter: [''],
            material: [''],
            grossWeight: [''],
            tareWeight: [''],
            grossTime: [''],
            tareTime: [''],
            grossDate: [''],
            tareDate: [''],
            notes: ['']
        });
    }

    ngOnInit(): void {
        this.vehicleService.getAllVehicles().subscribe(data => this.vehicles = data);
        this.driverService.getAllDrivers().subscribe(data => this.drivers = data);

        // Check if editing
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.tripId = +id;
            this.tripService.getTripById(this.tripId).subscribe(trip => {
                this.tripForm.patchValue({
                    tripDate: trip.tripDate,
                    vehicleId: trip.vehicle?.id,
                    driverId: trip.driver?.id || null,
                    tonnage: trip.tonnage,
                    startLocation: trip.startLocation,
                    endLocation: trip.endLocation,
                    ticketNumber: trip.ticketNumber,
                    supplier: trip.supplier,
                    transporter: trip.transporter,
                    material: trip.material,
                    grossWeight: trip.grossWeight,
                    tareWeight: trip.tareWeight,
                    grossTime: trip.grossTime,
                    tareTime: trip.tareTime,
                    grossDate: trip.grossDate,
                    tareDate: trip.tareDate,
                    notes: trip.notes
                });
            });
        }
    }

    onSubmit() {
        if (this.tripForm.invalid) return;

        const { vehicleId, driverId, ...tripData } = this.tripForm.value;

        if (this.isEditMode && this.tripId) {
            this.tripService.updateTrip(this.tripId, tripData, vehicleId).subscribe({
                next: () => this.router.navigate(['/trips']),
                error: (err) => alert('Error updating trip: ' + err.message)
            });
        } else {
            this.tripService.createTrip(tripData, driverId, vehicleId).subscribe({
                next: () => this.router.navigate(['/trips']),
                error: (err) => alert('Error recording trip: ' + err.message)
            });
        }
    }

    onFileSelected(event: any) {
        const file: File = event.target.files[0];
        if (file) {
            this.uploadSlip(file);
        }
    }

    uploadSlip(file: File) {
        this.tripService.analyzeSlip(file).subscribe({
            next: (data) => {
                console.log('OCR Data:', data);
                // Auto-fill logic
                const patchData: any = {};

                if (data.vehicleNumber) {
                    const vehicle = this.vehicles.find(v => v.vehicleNumber.replace(/\W/g, '') === data.vehicleNumber.replace(/\W/g, ''));
                    if (vehicle) {
                        patchData.vehicleId = vehicle.id;
                    }
                }

                // Fields from Slip
                if (data.netWeight) patchData.tonnage = data.netWeight;
                if (data.ticketNumber) patchData.ticketNumber = data.ticketNumber;
                if (data.supplier) patchData.supplier = data.supplier;
                if (data.transporter) patchData.transporter = data.transporter;
                if (data.material) patchData.material = data.material;
                if (data.unloadingPoint) patchData.endLocation = data.unloadingPoint;

                if (data.grossWeight) patchData.grossWeight = data.grossWeight;
                if (data.tareWeight) patchData.tareWeight = data.tareWeight;

                if (data.grossTime) patchData.grossTime = data.grossTime;
                if (data.tareTime) patchData.tareTime = data.tareTime;

                // Gross Date (from OCR grossDate field)
                if (data.grossDate) {
                    const parsed = this.parseSlipDate(data.grossDate);
                    if (parsed) patchData.grossDate = parsed;
                }

                // Tare Date (from OCR tareDate field)
                if (data.tareDate) {
                    const parsed = this.parseSlipDate(data.tareDate);
                    if (parsed) patchData.tareDate = parsed;
                }

                // Trip Date — use grossDate if available, else tripDate
                if (data.grossDate) {
                    const parsed = this.parseSlipDate(data.grossDate);
                    if (parsed) patchData.tripDate = parsed;
                } else if (data.tripDate) {
                    const parsed = this.parseSlipDate(data.tripDate);
                    if (parsed) patchData.tripDate = parsed;
                }

                this.tripForm.patchValue(patchData);
            },
            error: (err) => alert('OCR Failed: ' + err.message)
        });
    }

    /**
     * Parse a date string from OCR (DD-MM-YYYY or DD/MM/YYYY) into YYYY-MM-DD for form input.
     */
    private parseSlipDate(dateStr: string): string | null {
        const parts = dateStr.split(/[-/]/);
        if (parts.length === 3) {
            const dateObj = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
            if (!isNaN(dateObj.getTime())) {
                return dateObj.toISOString().split('T')[0];
            }
        }
        return null;
    }
}
