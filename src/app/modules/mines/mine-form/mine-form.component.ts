import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MineService } from '../../../core/services/mine.service';
import { MINE_TYPES } from '../../../core/models/mine.model';

@Component({
    selector: 'app-mine-form',
    templateUrl: './mine-form.component.html',
    styleUrls: ['./mine-form.component.css']
})
export class MineFormComponent implements OnInit {
    mineForm: FormGroup;
    isEditMode = false;
    mineId: number | null = null;
    mineTypes = MINE_TYPES;
    showOtherType = false;

    constructor(
        private fb: FormBuilder,
        private mineService: MineService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.mineForm = this.fb.group({
            mineName: ['', Validators.required],
            mineCode: ['', Validators.required],
            mineType: ['', Validators.required],
            otherMineType: [''],
            location: ['', Validators.required],
            contactPerson: ['', [Validators.pattern('^[a-zA-Z ]*$')]],
            contactPhone: ['', [Validators.pattern('^[0-9]{0,10}$')]]
        });
    }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.mineId = +params['id'];
                this.mineService.getMineById(this.mineId).subscribe(mine => {
                    this.mineForm.patchValue(mine);
                    if (mine.mineType === 'Other') {
                        this.showOtherType = true;
                    }
                });
            }
        });
    }

    onMineTypeChange(value: string): void {
        this.showOtherType = value === 'Other';
        if (!this.showOtherType) {
            this.mineForm.get('otherMineType')?.setValue('');
        }
    }

    /** Allow only digits; block if already 10 digits */
    onPhoneKeyPress(event: KeyboardEvent): boolean {
        const input = event.target as HTMLInputElement;
        const charCode = event.which ?? event.keyCode;
        // Allow only digit keys (0–9)
        if (charCode < 48 || charCode > 57) {
            event.preventDefault();
            return false;
        }
        // Block if already 10 digits
        if (input.value.length >= 10) {
            event.preventDefault();
            return false;
        }
        return true;
    }

    /** Allow only letters and spaces */
    onNameKeyPress(event: KeyboardEvent): boolean {
        const charCode = event.which ?? event.keyCode;
        const char = String.fromCharCode(charCode);
        if (!/^[a-zA-Z ]$/.test(char)) {
            event.preventDefault();
            return false;
        }
        return true;
    }

    onSubmit() {
        if (this.mineForm.invalid) return;

        const formValue = { ...this.mineForm.value };
        if (formValue.mineType === 'Other' && formValue.otherMineType) {
            formValue.mineType = formValue.otherMineType;
        }
        delete formValue.otherMineType;

        if (this.isEditMode && this.mineId) {
            this.mineService.updateMine(this.mineId, formValue).subscribe(() => {
                this.router.navigate(['/mines']);
            });
        } else {
            this.mineService.createMine(formValue).subscribe(() => {
                this.router.navigate(['/mines']);
            });
        }
    }
}
