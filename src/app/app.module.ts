import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Core
import { JwtInterceptor } from './core/interceptors/jwt.interceptor';

// Auth Components
import { LoginComponent } from './modules/auth/login/login.component';
import { RegisterComponent } from './modules/auth/register/register.component';

// Dashboard Components
import { DashboardComponent } from './modules/dashboard/dashboard.component';

// Mine Components
import { MineListComponent } from './modules/mines/mine-list/mine-list.component';
import { MineFormComponent } from './modules/mines/mine-form/mine-form.component';

// Vehicle Components
import { VehicleListComponent } from './modules/vehicles/vehicle-list/vehicle-list.component';
import { VehicleFormComponent } from './modules/vehicles/vehicle-form/vehicle-form.component';
import { VehicleDocsDialogComponent } from './modules/vehicles/vehicle-docs-dialog/vehicle-docs-dialog.component';
import { MineChangeDialogComponent } from './modules/vehicles/mine-change-dialog/mine-change-dialog.component';

// Driver Components
import { DriverListComponent } from './modules/drivers/driver-list/driver-list.component';
import { DriverFormComponent } from './modules/drivers/driver-form/driver-form.component';

// Trip Components
import { TripListComponent } from './modules/trips/trip-list/trip-list.component';
import { TripFormComponent } from './modules/trips/trip-form/trip-form.component';

// Incentive Components
import { IncentiveDashboardComponent } from './modules/incentives/incentive-dashboard/incentive-dashboard.component';

// Material Modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@NgModule({
    declarations: [
        AppComponent,
        LoginComponent,
        RegisterComponent,
        DashboardComponent,
        MineListComponent,
        MineFormComponent,
        VehicleListComponent,
        VehicleFormComponent,
        VehicleDocsDialogComponent,
        MineChangeDialogComponent,
        DriverListComponent,
        DriverFormComponent,
        TripListComponent,
        TripFormComponent,
        IncentiveDashboardComponent
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        HttpClientModule,
        ReactiveFormsModule,
        FormsModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        MatSidenavModule,
        MatListModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatTableModule,
        MatSelectModule,
        MatTooltipModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatDialogModule,
        MatCheckboxModule,
        MatProgressBarModule
    ],
    providers: [
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
