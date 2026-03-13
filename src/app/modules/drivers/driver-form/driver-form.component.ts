import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DriverService } from '../../../core/services/driver.service';
import { MineService } from '../../../core/services/mine.service';
import { VehicleService } from '../../../core/services/vehicle.service';
import { Mine } from '../../../core/models/mine.model';
import { Vehicle } from '../../../core/models/vehicle.model';

@Component({
    selector: 'app-driver-form',
    templateUrl: './driver-form.component.html',
    styleUrls: ['./driver-form.component.css']
})
export class DriverFormComponent implements OnInit {
    driverForm: FormGroup;
    mines: Mine[] = [];
    vehicles: Vehicle[] = [];
    isEditMode = false;
    driverId: number | null = null;

    constructor(
        private fb: FormBuilder,
        private driverService: DriverService,
        private mineService: MineService,
        private vehicleService: VehicleService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.driverForm = this.fb.group({
            username: ['', Validators.required],
            fullName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
            mineId: ['', Validators.required],
            vehicleId: [''], // Optional vehicle assignment
            licenseNumber: ['', Validators.required],
            licenseExpiry: ['', Validators.required],
            experienceYears: ['', [Validators.required, Validators.min(0)]],
            aadharNumber: ['', [Validators.required, Validators.pattern('^[0-9]{12}$')]],
            bankName: ['', Validators.required],
            accountNumber: ['', Validators.required],
            ifscCode: ['', Validators.required],
            photoUrl: ['']
        });
    }

    ngOnInit(): void {
        this.mineService.getAllMines().subscribe(data => this.mines = data);
        this.vehicleService.getAllVehicles().subscribe(data => this.vehicles = data);

        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.driverId = +id;
            this.loadDriverData(this.driverId);
            this.driverForm.get('username')?.disable();
        }
    }

    loadDriverData(id: number) {
        this.driverService.getDriverById(id).subscribe({
            next: (driver) => {
                console.log('Driver Data Loaded:', driver); // DEBUG LOG
                this.driverForm.patchValue({
                    username: driver.user?.username,
                    fullName: driver.fullName,
                    mineId: driver.mine?.id,
                    vehicleId: driver.vehicle?.id,
                    licenseNumber: driver.licenseNumber,
                    licenseExpiry: driver.licenseExpiry,
                    experienceYears: driver.experienceYears,
                    aadharNumber: driver.aadharNumber,
                    bankName: driver.bankName,
                    accountNumber: driver.accountNumber,
                    ifscCode: driver.ifscCode,
                    photoUrl: driver.photoUrl
                });
            },
            error: (err) => console.error('Error loading driver:', err)
        });
    }

    /** Allow only letters and spaces for the driver's full name */
    onFullNameKeyPress(event: KeyboardEvent): boolean {
        const char = String.fromCharCode(event.which ?? event.keyCode);
        if (!/^[a-zA-Z ]$/.test(char)) {
            event.preventDefault();
            return false;
        }
        return true;
    }

    onSubmit() {
        if (this.driverForm.invalid) return;

        const { username, mineId, vehicleId, ...driverData } = this.driverForm.getRawValue();

        if (this.isEditMode && this.driverId) {
            this.driverService.updateDriver(this.driverId, driverData, mineId, vehicleId).subscribe({
                next: () => this.router.navigate(['/drivers']),
                error: (err) => alert('Error updating driver: ' + err.message)
            });
        } else {
            this.driverService.registerDriver(driverData, username, mineId, vehicleId).subscribe({
                next: () => this.router.navigate(['/drivers']),
                error: (err) => alert('Error registering driver: ' + err.message)
            });
        }
    }
}
