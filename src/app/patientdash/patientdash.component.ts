import { Component, OnInit } from '@angular/core';
import { PatientService } from '../Services/patient.service';
import { ApiResponse } from '../Class/api-response';
import { Patient } from '../Class/patient';

@Component({
  selector: 'app-patientdash',
  templateUrl: './patientdash.component.html',
  styleUrls: ['./patientdash.component.css']
})
export class PatientdashComponent implements OnInit {

  constructor(private patientService: PatientService) { }

  patients: Patient[] = [];

  ngOnInit(): void {
    this.getAllPatients();
  }

  getAllPatients() {
    this.patientService.getPatients().subscribe(
      (response: ApiResponse<Patient[]>) => {
        this.patients = response?.data ?? [];
        //console.log(response.data);
      },
      (error) => {
        console.error('Error fetching patients:', error);
      }
    );
  }

}
