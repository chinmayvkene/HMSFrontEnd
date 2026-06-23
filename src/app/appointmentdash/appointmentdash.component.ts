import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../Services/appointment.service';
import { Appointment } from '../Class/appointment';
import { PatientService } from '../Services/patient.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-appointmentdash',
  templateUrl: './appointmentdash.component.html',
  styleUrls: ['./appointmentdash.component.css']
})
export class AppointmentdashComponent implements OnInit {

  isFormOpen: boolean = false;

  constructor(private appointmentService: AppointmentService, private patientService: PatientService, private formBuilder: FormBuilder) { }

  appointments: Appointment[] = [];
  waitingPatientsCount: number = 0;
  priorityPatientsCount: number = 0;

  appointmentForm!: FormGroup;  

  ngOnInit(): void {
    this.getAllAppointments();
    this.getWaitingPatientsCount();
    this.getPriorityPatientsCount();


    this.appointmentForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      age: ['', [Validators.required]],
      symptoms: ['', [Validators.required]],
      number: ['', [Validators.required]]
    });
  }

  getPriorityPatientsCount() {
    this.patientService.getPriorityPatientsCount().subscribe(
      (response) => {
        this.priorityPatientsCount = response?.data ?? 0;
      },
      (error) => {
        console.error('Error fetching priority patients count:', error);
      }
    );
  }

  getWaitingPatientsCount() {
    this.patientService.getWaitingPatientsCount().subscribe(
      (response) => {
        this.waitingPatientsCount = response?.data ?? 0;
      },
      (error) => {
        console.error('Error fetching waiting patients count:', error);
      }
    );
  }

  getAllAppointments() {
    this.appointmentService.getAppointments().subscribe(
      (response) => {
        this.appointments = response?.data ?? [];
      },
      (error) => {
        console.error('Error fetching appointments:', error);
      }
    );
  }

  openForm(): void {
    this.isFormOpen = true;
  }

  closeForm(): void {
    this.isFormOpen = false;
    this.appointmentForm.reset(); 
  }

  onSubmit(): void {
    if (this.appointmentForm.valid) {
      const newAppointment: any = {
        name: this.appointmentForm.value.name,
        age: this.appointmentForm.value.age,
        symptoms: this.appointmentForm.value.symptoms,
        number: this.appointmentForm.value.number
      };

      this.appointmentService.addAppointment(newAppointment).subscribe(
        (response) => {
          console.log('Appointment added successfully:', response);
          this.getAllAppointments(); 
        },
        (error) => {
          console.error('Error adding appointment:', error);
        }
      );
      this.closeForm(); // Hide form after successful submission
    }
  }


  deleteAppointment(id: number): void {
    if (confirm('Are you sure you want to delete this appointment?')) {
      this.appointmentService.deleteAppointment(id).subscribe(
        () => {
          //console.log('Appointment deleted successfully:', response);
          this.getAllAppointments(); 
        },
        (error) => {
          console.error('Error deleting appointment:', error);
        }
      );
    }
  }
}

