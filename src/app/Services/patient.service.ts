import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '../Class/api-response';
import { Patient } from '../Class/patient';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor(private http: HttpClient) { }

  baseUrl = "http://localhost:8080";

  getPatients(): Observable<ApiResponse<Patient[]>> {
    return this.http.get<ApiResponse<Patient[]>>(`${this.baseUrl}/allpatients`);
  }

  getPatientById(id: number): Observable<ApiResponse<Patient>> {
    return this.http.get<ApiResponse<Patient>>(`${this.baseUrl}/patient/${id}`);
  }

  addPatient(patient: Patient): Observable<ApiResponse<Patient>> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<ApiResponse<Patient>>(`${this.baseUrl}/addpatient`, patient, { headers });
  }

  updatePatient(patient: Patient): Observable<ApiResponse<Patient>> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<ApiResponse<Patient>>(`${this.baseUrl}/updatepatient`, patient, { headers });
  }

  deletePatient(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/deletepatient/${id}`);
  }

  getWaitingPatientsCount(): Observable<ApiResponse<number>> {
    return this.http.get<ApiResponse<number>>(`${this.baseUrl}/waitingpatients`);
  }

  getPriorityPatientsCount(): Observable<ApiResponse<number>> {
    return this.http.get<ApiResponse<number>>(`${this.baseUrl}/prioritypatients`);
  }
}
