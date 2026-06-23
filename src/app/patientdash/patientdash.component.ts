import { Component, OnInit } from '@angular/core';
import { PatientService } from '../Services/patient.service';
import { ApiResponse } from '../Class/api-response';
import { Patient } from '../Class/patient';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-patientdash',
  templateUrl: './patientdash.component.html',
  styleUrls: ['./patientdash.component.css']
})
export class PatientdashComponent implements OnInit {

  constructor(private patientService: PatientService, private formBuilder: FormBuilder) { }

  patients: Patient[] = [];
  patientForm!: FormGroup;

  patient!: Patient;
  bloodGroups: string[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  ngOnInit(): void {
    this.getAllPatients();

    this.patientForm = this.formBuilder.group({
      id: [''],
      name: ['', Validators.required],
      age: ['',Validators.required],
      blood: ['',Validators.required],
      prescription: ['',Validators.required],
      dose: ['',Validators.required],
      fees: ['',Validators.required],
      urgency: ['',Validators.required]
    });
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

  deletePatient(id: number) {
    if (confirm('Are you sure you want to delete this patient?')) {
      this.patientService.deletePatient(id).subscribe(
        () => {
          //console.log('Patient deleted successfully:', response);
          // Refresh the patient list after deletion
          this.getAllPatients();
        },
        (error) => {
          console.error('Error deleting patient:', error);
        }
      );
    }
  }
  
  onSubmit() {
    if (this.patientForm.valid) {
      const newPatient: any = {
        //id: this.patientForm.value.id,
        name: this.patientForm.value.name,
        age: this.patientForm.value.age,
        blood: this.patientForm.value.blood,
        prescription: this.patientForm.value.prescription,
        dose: this.patientForm.value.dose,
        fees: this.patientForm.value.fees,
        urgency: this.patientForm.value.urgency
      };

      this.patientService.addPatient(newPatient).subscribe(
        (response) => {
          console.log('Patient added successfully:', response);
          this.getAllPatients(); 
        },
        (error) => {
          console.error('Error adding patient:', error);
        }
      ); // Hide form after successful submission
    }
    this.patientForm.reset(); // Reset the form after submission
  }

  editPatient(existingPatient: Patient) {
    this.patientForm.reset();
    this.patientService.getPatientById(existingPatient.id).subscribe(
      (response) => {
        this.patient = response?.data ?? existingPatient;
        this.patientForm.patchValue({
          id: this.patient.id,
          name: this.patient.name,
          age: this.patient.age,
          blood: this.patient.blood,
          prescription: this.patient.prescription,
          dose: this.patient.dose,
          fees: this.patient.fees,
          urgency: this.patient.urgency
        });
      },
      (error) => {
        console.error('Error fetching patient for update:', error);
      }
    );
  }
  
  updatePatient() {
    debugger;
    if (this.patientForm.valid) {
      // const updatedPatient: Patient = {
      //   id: this.patient.id,
      //   name: this.patientForm.value.name,
      //   age: this.patientForm.value.age,
      //   blood: this.patientForm.value.blood,
      //   prescription: this.patientForm.value.prescription,
      //   dose: this.patientForm.value.dose,
      //   fees: this.patientForm.value.fees,
      //   urgency: this.patientForm.value.urgency
      // };
      const updatedPatient = { ...this.patientForm.getRawValue() };
      this.patientService.updatePatient(updatedPatient).subscribe(
        (response) => {
          debugger;
          console.log('Patient updated successfully:', response);
          this.getAllPatients();
          this.patientForm.reset();
        },
        (error) => {
          console.error('Error updating patient:', error);
        }
      );
    }
  }
}
