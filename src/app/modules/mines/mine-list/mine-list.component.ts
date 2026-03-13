import { Component, OnInit } from '@angular/core';
import { MineService } from '../../../core/services/mine.service';
import { Mine } from '../../../core/models/mine.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-mine-list',
    templateUrl: './mine-list.component.html',
    styleUrls: ['./mine-list.component.css']
})
export class MineListComponent implements OnInit {
    mines: Mine[] = [];
    displayedColumns: string[] = ['name', 'code', 'type', 'location', 'contact', 'actions'];
    isAdmin = false;

    constructor(
        private mineService: MineService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        this.mineService.getAllMines().subscribe(data => {
            this.mines = data;
        });
        this.isAdmin = this.authService.hasRole(['ADMIN']);
    }

    deleteMine(id: number) {
        if (confirm('Are you sure you want to delete this mine?')) {
            this.mineService.deleteMine(id).subscribe(() => {
                this.mines = this.mines.filter(m => m.id !== id);
            });
        }
    }
}
