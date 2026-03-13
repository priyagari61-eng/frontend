import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { VehicleService } from '../../../core/services/vehicle.service';
import { MineService } from '../../../core/services/mine.service';
import { Mine } from '../../../core/models/mine.model';
import { VEHICLE_TYPES } from '../../../core/models/vehicle.model';
import { VehicleDocsDialogComponent, DocStatus } from '../vehicle-docs-dialog/vehicle-docs-dialog.component';
import { MineChangeDialogComponent } from '../mine-change-dialog/mine-change-dialog.component';

@Component({
    selector: 'app-vehicle-form',
    templateUrl: './vehicle-form.component.html',
    styleUrls: ['./vehicle-form.component.css']
})
export class VehicleFormComponent implements OnInit {
    vehicleForm: FormGroup;
    mines: Mine[] = [];
    vehicleTypes = VEHICLE_TYPES;
    selectedFiles: { [key: string]: File } = {};
    isEditMode = false;
    vehicleId: number | null = null;
    /** Stores the mineId when entering edit mode, to detect changes. */
    originalMineId: number | null = null;

    constructor(
        private fb: FormBuilder,
        private vehicleService: VehicleService,
        private mineService: MineService,
        private router: Router,
        private route: ActivatedRoute,
        private dialog: MatDialog
    ) {
        this.vehicleForm = this.fb.group({
            vehicleNumber: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9-]+$')]],
            vehicleType: ['', Validators.required],
            capacityTonnage: ['', [Validators.required, Validators.min(0)]],
            model: ['', Validators.required],
            year: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
            rcNumber: ['', Validators.required],
            permitNumber: ['', Validators.required],
            mineId: ['', Validators.required],
            isActive: [true]
        });
    }

    ngOnInit(): void {
        this.mineService.getAllMines().subscribe(data => this.mines = data);

        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.vehicleId = +id;
            this.loadVehicleData(this.vehicleId);
        }
    }

    loadVehicleData(id: number) {
        this.vehicleService.getVehicleById(id).subscribe({
            next: (vehicle) => {
                console.log('Vehicle Data Loaded:', vehicle);
                const mineId = vehicle.mine?.id ?? null;
                this.originalMineId = mineId;
                this.vehicleForm.patchValue({
                    vehicleNumber: vehicle.vehicleNumber,
                    vehicleType: vehicle.vehicleType,
                    capacityTonnage: (vehicle as any).capacityTonnage || vehicle.capacity,
                    model: vehicle.model,
                    year: (vehicle as any).year || vehicle.makeYear,
                    rcNumber: vehicle.rcNumber,
                    permitNumber: vehicle.permitNumber,
                    mineId: mineId,
                    isActive: vehicle.isActive
                });
            },
            error: (err) => console.error('Error loading vehicle:', err)
        });
    }

    /** Allow only letters, digits, and hyphens for vehicle number (e.g. OD-02-1234) */
    onVehicleNumberKeyPress(event: KeyboardEvent): boolean {
        const char = String.fromCharCode(event.which ?? event.keyCode);
        if (!/^[a-zA-Z0-9-]$/.test(char)) {
            event.preventDefault();
            return false;
        }
        return true;
    }

    onFileSelected(event: any, fieldName: string) {
        if (event.target.files.length > 0) {
            this.selectedFiles[fieldName] = event.target.files[0];
        }
    }

    // ── Submit ──────────────────────────────────────────────────────────────

    onSubmit() {
        if (this.vehicleForm.invalid) return;

        if (this.isEditMode && this.vehicleId) {
            this.handleEditSubmit();
        } else {
            this.handleRegisterSubmit();
        }
    }

    /** Register path: show document dialog if any doc is missing. */
    private handleRegisterSubmit() {
        const docStatuses: DocStatus[] = [
            { key: 'rcDoc', label: 'RC Document', uploaded: !!this.selectedFiles['rcDoc'] },
            { key: 'insuranceDoc', label: 'Insurance Policy', uploaded: !!this.selectedFiles['insuranceDoc'] },
            { key: 'permitDoc', label: 'Permit Document', uploaded: !!this.selectedFiles['permitDoc'] },
            { key: 'taxDoc', label: 'Tax Token', uploaded: !!this.selectedFiles['taxDoc'] },
            { key: 'pollutionDoc', label: 'Pollution Certificate', uploaded: !!this.selectedFiles['pollutionDoc'] },
        ];

        const allUploaded = docStatuses.every(d => d.uploaded);

        if (allUploaded) {
            // All docs present — submit directly
            this.submitRegistration();
            return;
        }

        // Some docs missing — show dialog
        const dialogRef = this.dialog.open(VehicleDocsDialogComponent, {
            width: '500px',
            disableClose: false,
            data: { docs: docStatuses }
        });

        dialogRef.afterClosed().subscribe((result: { skipped: boolean } | undefined) => {
            if (!result) return; // Dialog dismissed via backdrop
            if (result.skipped) {
                // User chose to skip — proceed without docs
                this.submitRegistration();
            }
            // If result.skipped === false, user clicked "Upload Documents" — stay on form
        });
    }

    /** Edit path: show mine-change approval dialog if mine changed. */
    private handleEditSubmit() {
        const currentMineId = this.vehicleForm.get('mineId')?.value;
        const mineChanged = this.originalMineId !== null && currentMineId !== this.originalMineId;

        if (!mineChanged) {
            this.submitUpdate();
            return;
        }

        const oldMine = this.mines.find(m => m.id === this.originalMineId);
        const newMine = this.mines.find(m => m.id === currentMineId);

        const dialogRef = this.dialog.open(MineChangeDialogComponent, {
            width: '460px',
            disableClose: false,
            data: {
                oldMineName: oldMine?.mineName ?? 'Unknown Mine',
                newMineName: newMine?.mineName ?? 'Unknown Mine'
            }
        });

        dialogRef.afterClosed().subscribe((approved: boolean | undefined) => {
            if (approved) {
                this.submitUpdate();
            }
            // If false or undefined — user cancelled, stay on form
        });
    }

    private submitRegistration() {
        const formData = this.buildFormData();
        const mineId = this.vehicleForm.get('mineId')?.value;
        this.vehicleService.registerVehicle(formData, mineId).subscribe({
            next: () => this.router.navigate(['/vehicles']),
            error: (err) => alert('Error registering vehicle: ' + err.message)
        });
    }

    private submitUpdate() {
        const formData = this.buildFormData();
        const mineId = this.vehicleForm.get('mineId')?.value;
        this.vehicleService.updateVehicle(this.vehicleId!, formData, mineId).subscribe({
            next: () => this.router.navigate(['/vehicles']),
            error: (err) => alert('Error updating vehicle: ' + err.message)
        });
    }

    private buildFormData(): FormData {
        const formData = new FormData();
        const vehicleData = {
            vehicleNumber: this.vehicleForm.get('vehicleNumber')?.value,
            vehicleType: this.vehicleForm.get('vehicleType')?.value,
            capacityTonnage: this.vehicleForm.get('capacityTonnage')?.value,
            model: this.vehicleForm.get('model')?.value,
            year: this.vehicleForm.get('year')?.value,
            rcNumber: this.vehicleForm.get('rcNumber')?.value,
            permitNumber: this.vehicleForm.get('permitNumber')?.value,
            isActive: this.vehicleForm.get('isActive')?.value
        };

        formData.append('vehicle', new Blob([JSON.stringify(vehicleData)], { type: 'application/json' }));

        if (this.selectedFiles['rcDoc']) formData.append('rcDoc', this.selectedFiles['rcDoc']);
        if (this.selectedFiles['pollutionDoc']) formData.append('pollutionDoc', this.selectedFiles['pollutionDoc']);
        if (this.selectedFiles['taxDoc']) formData.append('taxDoc', this.selectedFiles['taxDoc']);
        if (this.selectedFiles['insuranceDoc']) formData.append('insuranceDoc', this.selectedFiles['insuranceDoc']);
        if (this.selectedFiles['permitDoc']) formData.append('permitDoc', this.selectedFiles['permitDoc']);

        return formData;
    }
}

