import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppointmentService } from '../appointments/appointment.service';
import { PetService } from './pet.service';

@Component({
  selector: 'app-history',
  template: `
  <div class="card" *ngIf="pet">
    <h2>Historial - {{pet.name}}</h2>
    <p>Dueño: {{pet.owner.name}}</p>
    <div *ngIf="history.length; else none">
      <ul>
        <li *ngFor="let item of history">
          <strong>{{item.date | fechaCorta}}</strong> - {{item.reason}}
        </li>
      </ul>
    </div>
    <ng-template #none><p>No hay historial para esta mascota.</p></ng-template>
  </div>
  `
})
export class HistoryComponent {
  pet: any;
  history: any[] = [];

  constructor(route: ActivatedRoute, private petService: PetService, private apptService: AppointmentService) {
    const id = route.snapshot.paramMap.get('id')!;
    this.pet = this.petService.getById(id);
    if (this.pet) {
      this.history = this.apptService.getByPetId(id);
    }
  }
}
