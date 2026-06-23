import { Component, OnInit } from '@angular/core';
import { MedicineService } from '../Services/medicine.service';
import { Medicine } from '../Class/medicine';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-medicinedash',
  templateUrl: './medicinedash.component.html',
  styleUrls: ['./medicinedash.component.css']
})
export class MedicinedashComponent implements OnInit {
  totalStock: number = 0;

  constructor(private medicineService: MedicineService, private formBuilder: FormBuilder) { }

  medicines: Medicine[] = [];
  medicineForm!: FormGroup;
  totalMedicinesCount: number = 0;

  ngOnInit(): void {
    this.getAllMedicines();
    this.medicineForm = this.formBuilder.group({
      id: [''],
      drugName: ['', Validators.required],
      stock: ['', Validators.required]
    });
  }

  getAllMedicines() {
    this.medicineService.getMedicines().subscribe(
      (response) => {
        this.medicines = response.data;
        this.calculateTotalMedicinesCountAndStock();
        console.log('Medicines fetched successfully:', this.medicines);
      },
      (error) => {
        console.error('Error fetching medicines:', error);
      }
    );
  }

  getStockClass(stock: number): string {
    if (stock < 20) {
      return 'stock-critical';
    } else if (stock < 50) {
      return 'stock-low';
    }
    return 'stock-optimal';
  }

  onSubmit() {
    if (this.medicineForm.valid) {
      this.medicineService.addMedicine(this.medicineForm.value).subscribe(
        (response) => {
          console.log('Medicine added successfully:', response);
          this.getAllMedicines();
          this.medicineForm.reset();
        },
        (error) => {
          console.error('Error adding medicine:', error);
        }
      );  
    } else{
      console.error('Form is invalid');
    } 
  }

  editMedicine(medicine: Medicine) {
    this.medicineService.getMedicineById(medicine.id).subscribe(
      (response) => {
        const existingMedicine = response.data;
        if (existingMedicine) {
          this.medicineForm.patchValue(existingMedicine);
          // Open the edit modal here (if using a modal)
        } else {
          console.error('Medicine not found for editing');
        }
      },
      (error) => {
        console.error('Error fetching medicine for editing:', error);
      }
    );  
  }

  onUpdateSubmit() {
    if (this.medicineForm.valid) {
      const updatedMedicine = { ...this.medicineForm.getRawValue() }; // Get raw value to include disabled fields if any
      this.medicineService.updateMedicine(updatedMedicine).subscribe(
        (response) => {
          console.log('Medicine updated successfully:', response);
          this.getAllMedicines();
          this.medicineForm.reset();
        },
        (error) => {
          console.error('Error updating medicine:', error);
        }
      );  
    } else{
      console.error('Form is invalid');
    }
  }

  deleteMedicine(id: number) {
    if (confirm('Are you sure you want to delete this medicine?')) {
      this.medicineService.deleteMedicine(id).subscribe(
        () => {
          console.log('Medicine deleted successfully');
          this.getAllMedicines();
        },
        (error) => {
          console.error('Error deleting medicine:', error);
        }
      );
    }
  }

  calculateTotalMedicinesCountAndStock(){
    this.totalMedicinesCount = this.medicines.length;
    this.totalStock = this.medicines.reduce((sum, medicine) => sum + Number(medicine.stock), 0);
  }
}
