import { Injectable } from '@angular/core';
import { Appointment } from './appointment.model';

@Injectable()
export class AppointmentService {
  private key = 'vet_appts';

  private load(): Appointment[] {
    const raw = localStorage.getItem(this.key);
    return raw ? JSON.parse(raw) : [];
  }
  private save(items: Appointment[]) {
    localStorage.setItem(this.key, JSON.stringify(items));
  }

  getAll(): Appointment[] {
    return this.load();
  }

  getByPetId(petId: string) {
    return this.load().filter(a => a.petId === petId);
  }

  add(appt: Appointment) {
    const list = this.load();
    list.push(appt);
    this.save(list);
  }

  availableSlotsForDay(dateIso: string) {
    // simple mock: return hourly slots 9..16 if not occupied
    const day = dateIso.split('T')[0];
    const occupied = this.load().filter(a => a.date.startsWith(day)).map(a => new Date(a.date).getHours());
    const slots = [];
    for (let h=9; h<=16; h++) {
      if (!occupied.includes(h)) slots.push(`${day}T${String(h).padStart(2,'0')}:00:00`);
    }
    return slots;
  }
}
