import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Medicine } from '../Class/medicine';
import { Observable } from 'rxjs';
import { ApiResponse } from '../Class/api-response';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {

  constructor(private http: HttpClient) { }

  baseUrl = "http://localhost:8080";
  
  getMedicines(): Observable<ApiResponse<Medicine[]>> {
    return this.http.get<ApiResponse<Medicine[]>>(`${this.baseUrl}/allmedicines`);
  }

  getMedicineById(id: number): Observable<ApiResponse<Medicine>> {
    return this.http.get<ApiResponse<Medicine>>(`${this.baseUrl}/medicine/${id}`);
  }


  addMedicine(medicine: Medicine): Observable<ApiResponse<Medicine>> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<ApiResponse<Medicine>>(`${this.baseUrl}/addmedicine`, medicine, { headers });
  }

  updateMedicine(medicine: Medicine): Observable<ApiResponse<Medicine>> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<ApiResponse<Medicine>>(`${this.baseUrl}/updatemedicine`, medicine, { headers });
  }

  deleteMedicine(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/deletemedicine/${id}`);
  }
}
