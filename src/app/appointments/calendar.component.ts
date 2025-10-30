import { Component } from '@angular/core';
import { AppointmentService } from './appointment.service';
import { PetService } from '../pets/pet.service';
import { v4 as uuidv4 } from 'uuid';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-calendar',
  template: `
  <div class="card">
    <h2>Agenda de citas</h2>
    <div>
      <label>Seleccionar fecha</label>
      <input type="date" [(ngModel)]="selectedDate">
      <button (click)="loadSlots()">Ver horarios</button>
    </div>

    <div *ngIf="slots?.length">
      <h3>Horarios disponibles ({{selectedDate}})</h3>
      <ul>
        <li *ngFor="let s of slots" [appUpcoming]="s">
          {{s | fechaCorta}} 
          <button (click)="openBooking(s)">Reservar</button>
        </li>
      </ul>
    </div>

    <div *ngIf="bookingOpen" class="card">
      <h3>Reservar cita {{bookingSlot | fechaCorta}}</h3>
      <form [formGroup]="bookingForm" (ngSubmit)="book()">
        <div>
          <label>Seleccionar mascota</label><br>
          <select formControlName="petId">
            <option *ngFor="let p of pets" [value]="p.id">{{p.name}} ({{p.owner.name}})</option>
          </select>
        </div>
        <div>
          <label>Motivo</label><br>
          <input formControlName="reason">
        </div>
        <div style="margin-top:8px;">
          <button type="submit" [disabled]="bookingForm.invalid">Confirmar</button>
          <button type="button" (click)="cancelBooking()">Cancelar</button>
        </div>
      </form>
    </div>

    <div class="card">
      <h3>Citas próximas</h3>
      <ul>
        <li *ngFor="let a of appts">{{a.date | fechaCorta}} - {{getPetName(a.petId) || 'Mascota eliminada'}} - {{a.status}}</li>
      </ul>
    </div>
  </div>
  `
})
export class CalendarComponent {
  selectedDate = new Date().toISOString().split('T')[0];
  slots: string[] = [];
  pets: any[] = [];
  bookingOpen = false;
  bookingSlot = '';
  bookingForm = this.fb.group({
    petId: ['', Validators.required],
    reason: ['']
  });
  appts: any[] = [];

  constructor(private appt: AppointmentService, private petService: PetService, private fb: FormBuilder) {
    this.pets = this.petService.getAll();
    this.appts = this.appt.getAll();
  }

  loadSlots() {
    const iso = this.selectedDate + 'T00:00:00';
    this.slots = this.appt.availableSlotsForDay(iso);
  }

  openBooking(slot: string) {
    this.bookingOpen = true;
    this.bookingSlot = slot;
  }

  cancelBooking() {
    this.bookingOpen = false;
    this.bookingForm.reset();
  }

 book() {
  if (this.bookingForm.invalid) return;

  const ap: any = {
    id: uuidv4(),
    petId: this.bookingForm.value.petId ?? '',
    date: this.bookingSlot,
    reason: this.bookingForm.value.reason ?? 'Sin motivo',
    status: 'scheduled'
  };

  this.appt.add(ap);
  this.appts = this.appt.getAll();
  this.cancelBooking();
}

}
