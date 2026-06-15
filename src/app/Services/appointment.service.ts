import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Appointment } from '../Class/appointment';
import { Observable } from 'rxjs';
import { ApiResponse } from '../Class/api-response';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  constructor(private http: HttpClient) { }

  baseUrl = "http://localhost:8080";
  
  getAppointments(): Observable<ApiResponse<Appointment[]>> {
    return this.http.get<ApiResponse<Appointment[]>>(`${this.baseUrl}/allappointments`);
  }

  addAppointment(appointment: Appointment): Observable<ApiResponse<Appointment>> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<ApiResponse<Appointment>>(`${this.baseUrl}/addappointment`, appointment, { headers });
  }

  updateAppointment(appointment: Appointment): Observable<ApiResponse<Appointment>> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<ApiResponse<Appointment>>(`${this.baseUrl}/updateappointment`, appointment, { headers });
  }

  deleteAppointment(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/deleteappointment/${id}`);
  }
}
