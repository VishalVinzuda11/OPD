import { Component } from '@angular/core';
import { PatientComponent } from './patient/patient.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PatientComponent],
  template: `
    <h1 style="text-align:center">OPD Management System</h1>
    <app-patient></app-patient>
  `
})
export class AppComponent {}
