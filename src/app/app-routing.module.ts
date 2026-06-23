import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientdashComponent } from './patientdash/patientdash.component';
import { AppointmentdashComponent } from './appointmentdash/appointmentdash.component';
import { HomedashComponent } from './homedash/homedash.component';
import { MedicinedashComponent } from './medicinedash/medicinedash.component';

const routes: Routes = [
  {path:'homedash', component: HomedashComponent},
  {path:'', redirectTo: '/homedash', pathMatch: 'full'},
  {path: 'patientdash', component: PatientdashComponent},
  {path: 'appointmentdash', component: AppointmentdashComponent},
  {path: 'medicinedash', component: MedicinedashComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
