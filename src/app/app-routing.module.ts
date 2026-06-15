import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientdashComponent } from './patientdash/patientdash.component';
import { AppointmentdashComponent } from './appointmentdash/appointmentdash.component';

const routes: Routes = [
  {path: 'patientdash', component: PatientdashComponent},
  {path: 'appointmentdash', component: AppointmentdashComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
