import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from './patient.service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.css']
})
export class PatientComponent implements OnInit {

  patient: any = {};
  patients: any[] = [];

  constructor(private service: PatientService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.service.getAll().subscribe(res => {
      this.patients = res;
    });
  }

  savePatient(): void {
    this.service.add(this.patient).subscribe(() => {
      this.patient = {};
      this.loadPatients();
    });
  }
}
