import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface MineChangeDialogData {
    oldMineName: string;
    newMineName: string;
}

@Component({
    selector: 'app-mine-change-dialog',
    templateUrl: './mine-change-dialog.component.html',
    styleUrls: ['./mine-change-dialog.component.css']
})
export class MineChangeDialogComponent {
    constructor(
        public dialogRef: MatDialogRef<MineChangeDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: MineChangeDialogData
    ) { }

    onCancel(): void {
        this.dialogRef.close(false);
    }

    onRequestApproval(): void {
        this.dialogRef.close(true);
    }
}
