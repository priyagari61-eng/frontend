import { Component, OnInit } from '@angular/core';
import { VehicleService } from '../../../core/services/vehicle.service';
import { Vehicle } from '../../../core/models/vehicle.model';
import { AuthService } from '../../../core/services/auth.service';

/** 180 days = 6 months renewal cycle. Warning starts 30 days before. */
const RENEWAL_DAYS = 180;
const WARN_BEFORE_DAYS = 30;

export type DocStatus = 'ok' | 'expiring' | 'expired' | 'missing';

@Component({
    selector: 'app-vehicle-list',
    templateUrl: './vehicle-list.component.html',
    styleUrls: ['./vehicle-list.component.css']
})
export class VehicleListComponent implements OnInit {
    vehicles: Vehicle[] = [];
    displayedColumns: string[] = ['number', 'type', 'model', 'mine', 'status', 'docs', 'actions'];
    isAdminOrManager = false;

    /** Vehicles that have expired or expiring Pollution / Tax docs */
    alertVehicles: { vehicle: Vehicle; issues: string[] }[] = [];

    constructor(
        private vehicleService: VehicleService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        this.loadVehicles();
        this.isAdminOrManager = this.authService.hasRole(['ADMIN', 'MANAGER']);
    }

    loadVehicles() {
        this.vehicleService.getAllVehicles().subscribe(data => {
            this.vehicles = data;
            this.computeAlerts();
        });
    }

    // ── Expiry Helpers ───────────────────────────────────────────────────────

    /** Returns how many days since the document was uploaded, or null if no date. */
    private daysSince(dateStr?: string): number | null {
        if (!dateStr) return null;
        const uploaded = new Date(dateStr);
        const now = new Date();
        return Math.floor((now.getTime() - uploaded.getTime()) / (1000 * 60 * 60 * 24));
    }

    /** Returns 'ok' | 'expiring' | 'expired' | 'missing' for a given upload date string. */
    getDocStatus(dateStr?: string): DocStatus {
        const days = this.daysSince(dateStr);
        if (days === null) return 'missing';
        if (days >= RENEWAL_DAYS) return 'expired';
        if (days >= RENEWAL_DAYS - WARN_BEFORE_DAYS) return 'expiring';
        return 'ok';
    }

    /** Human-readable tooltip: "X days overdue" or "expires in X days". */
    getDocTooltip(label: string, dateStr?: string): string {
        const days = this.daysSince(dateStr);
        if (days === null) return `${label}: Not uploaded`;
        if (days >= RENEWAL_DAYS) return `${label}: ${days - RENEWAL_DAYS} day(s) overdue — renewal required!`;
        const remaining = RENEWAL_DAYS - days;
        if (remaining <= WARN_BEFORE_DAYS) return `${label}: Expires in ${remaining} day(s)`;
        return `${label}: Valid (${remaining} days remaining)`;
    }

    /** Build the banner list of vehicles with doc issues. */
    private computeAlerts() {
        this.alertVehicles = [];
        for (const v of this.vehicles) {
            const issues: string[] = [];
            const pStatus = this.getDocStatus(v.pollutionUploadedAt);
            const tStatus = this.getDocStatus(v.taxUploadedAt);
            if (pStatus === 'expired') issues.push('Pollution Certificate expired');
            else if (pStatus === 'expiring') issues.push('Pollution Certificate expiring soon');
            else if (pStatus === 'missing') issues.push('Pollution Certificate not uploaded');
            if (tStatus === 'expired') issues.push('Tax Token expired');
            else if (tStatus === 'expiring') issues.push('Tax Token expiring soon');
            else if (tStatus === 'missing') issues.push('Tax Token not uploaded');
            if (issues.length) this.alertVehicles.push({ vehicle: v, issues });
        }
    }

    // ── Actions ──────────────────────────────────────────────────────────────

    viewDocument(path: string | undefined) {
        if (path) {
            window.open(`http://localhost:8080/uploads/vehicles/${path}`, '_blank');
        }
    }

    deleteVehicle(id: number) {
        if (confirm('Are you sure you want to delete this vehicle?')) {
            this.vehicleService.deleteVehicle(id).subscribe({
                next: () => this.loadVehicles(),
                error: (err) => {
                    console.error('Delete failed', err);
                    alert('Failed to delete vehicle: ' + (err.error || err.message));
                }
            });
        }
    }
}

