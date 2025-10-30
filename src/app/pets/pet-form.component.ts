import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { v4 as uuidv4 } from 'uuid';
import { PetService } from './pet.service';

@Component({
  selector: 'app-pet-form',
  template: `
  <div class="card">
    <h2>Registrar nueva mascota</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <div>
        <label>Dueño</label><br>
        <input formControlName="ownerName" placeholder="Nombre del dueño">
      </div>
      <div>
        <label>Teléfono</label><br>
        <input formControlName="ownerPhone" placeholder="Teléfono">
      </div>
      <div>
        <label>Nombre Mascota</label><br>
        <input formControlName="petName" placeholder="Nombre de la mascota">
      </div>
      <div>
        <label>Especie</label><br>
        <input formControlName="species" placeholder="Perro/Gato/etc">
      </div>
      <div style="margin-top:8px;">
        <button type="submit" [disabled]="form.invalid">Registrar</button>
      </div>
    </form>
    <p *ngIf="saved">Mascota registrada correctamente!</p>
  </div>
  `
})
export class PetFormComponent {
  saved = false;
  form = this.fb.group({
    ownerName: ['', Validators.required],
    ownerPhone: [''],
    petName: ['', Validators.required],
    species: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private petService: PetService) {}

  submit() {
    if (this.form.invalid) return;
    const id = uuidv4();
    const pet = {
      id,
      name: this.form.value.petName,
      species: this.form.value.species,
      owner: {
        id: uuidv4(),
        name: this.form.value.ownerName,
        phone: this.form.value.ownerPhone
      }
    };
    this.petService.add(pet);
    this.saved = true;
    this.form.reset();
  }
}
