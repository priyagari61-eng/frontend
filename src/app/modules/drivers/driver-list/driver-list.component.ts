import { Component, OnInit } from '@angular/core';
import { DriverService } from '../../../core/services/driver.service';
import { Driver } from '../../../core/models/driver.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-driver-list',
    templateUrl: './driver-list.component.html',
    styleUrls: ['./driver-list.component.css']
})
export class DriverListComponent implements OnInit {
    drivers: Driver[] = [];
    displayedColumns: string[] = ['photo', 'name', 'license', 'expiry', 'experience', 'bank', 'mine', 'vehicle', 'actions'];
    isAdminOrManager = false;

    constructor(
        private driverService: DriverService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        this.loadDrivers();
        this.isAdminOrManager = this.authService.hasRole(['ADMIN', 'MANAGER']);
    }

    loadDrivers() {
        this.driverService.getAllDrivers().subscribe(data => {
            this.drivers = data;
        });
    }

    deleteDriver(id: number) {
        if (confirm('Are you sure you want to delete this driver?')) {
            this.driverService.deleteDriver(id).subscribe(() => {
                this.loadDrivers();
            });
        }
    }
}
