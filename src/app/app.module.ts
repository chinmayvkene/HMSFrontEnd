import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PatientdashComponent } from './patientdash/patientdash.component';
import { AppointmentdashComponent } from './appointmentdash/appointmentdash.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HomedashComponent } from './homedash/homedash.component';
import { MedicinedashComponent } from './medicinedash/medicinedash.component';

@NgModule({
  declarations: [
    AppComponent,
    PatientdashComponent,
    AppointmentdashComponent,
    HomedashComponent,
    MedicinedashComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
