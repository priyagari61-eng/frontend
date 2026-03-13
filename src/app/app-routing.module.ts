import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

import { LoginComponent } from './modules/auth/login/login.component';
import { RegisterComponent } from './modules/auth/register/register.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { MineListComponent } from './modules/mines/mine-list/mine-list.component';
import { MineFormComponent } from './modules/mines/mine-form/mine-form.component';
import { VehicleListComponent } from './modules/vehicles/vehicle-list/vehicle-list.component';
import { VehicleFormComponent } from './modules/vehicles/vehicle-form/vehicle-form.component';
import { DriverListComponent } from './modules/drivers/driver-list/driver-list.component';
import { DriverFormComponent } from './modules/drivers/driver-form/driver-form.component';
import { TripListComponent } from './modules/trips/trip-list/trip-list.component';
import { TripFormComponent } from './modules/trips/trip-form/trip-form.component';
import { IncentiveDashboardComponent } from './modules/incentives/incentive-dashboard/incentive-dashboard.component';

const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },

    // Mines
    { path: 'mines', component: MineListComponent, canActivate: [AuthGuard] },
    { path: 'mines/new', component: MineFormComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN'] } },
    { path: 'mines/edit/:id', component: MineFormComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN'] } },

    // Vehicles
    { path: 'vehicles', component: VehicleListComponent, canActivate: [AuthGuard] },
    { path: 'vehicles/register', component: VehicleFormComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'MANAGER'] } },
    { path: 'vehicles/edit/:id', component: VehicleFormComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'MANAGER'] } },

    // Drivers
    { path: 'drivers', component: DriverListComponent, canActivate: [AuthGuard] },
    { path: 'drivers/register', component: DriverFormComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'MANAGER'] } },
    { path: 'drivers/edit/:id', component: DriverFormComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'MANAGER'] } },

    // Trips
    { path: 'trips', component: TripListComponent, canActivate: [AuthGuard] },
    { path: 'trips/new', component: TripFormComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'MANAGER', 'SUPERVISOR'] } },
    { path: 'trips/edit/:id', component: TripFormComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'MANAGER', 'SUPERVISOR'] } },

    // Incentives
    { path: 'incentives', component: IncentiveDashboardComponent, canActivate: [AuthGuard] },

    { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
