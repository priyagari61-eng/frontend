import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface DocStatus {
    label: string;
    key: string;
    uploaded: boolean;
}

export interface VehicleDocsDialogData {
    docs: DocStatus[];
}

@Component({
    selector: 'app-vehicle-docs-dialog',
    templateUrl: './vehicle-docs-dialog.component.html',
    styleUrls: ['./vehicle-docs-dialog.component.css']
})
export class VehicleDocsDialogComponent {
    docs: DocStatus[];

    constructor(
        public dialogRef: MatDialogRef<VehicleDocsDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: VehicleDocsDialogData
    ) {
        this.docs = data.docs;
    }

    hasMissingDocs(): boolean {
        return this.docs.some(d => !d.uploaded);
    }

    /** User wants to continue uploading — close without submitting */
    onUpload(): void {
        this.dialogRef.close({ skipped: false });
    }

    /** User acknowledges missing docs and skips — submit anyway */
    onSkip(): void {
        this.dialogRef.close({ skipped: true });
    }
}
