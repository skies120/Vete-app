import { Injectable } from '@angular/core';
import { Pet } from './pet.model';

@Injectable()
export class PetService {
  private storageKey = 'vet_pets';

  constructor() {}

  private load(): Pet[] {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : [];
  }

  private save(items: Pet[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  getAll(): Pet[] {
    return this.load();
  }

  getById(id: string): Pet | undefined {
    return this.load().find(p => p.id === id);
  }

  add(pet: Pet) {
    const list = this.load();
    list.push(pet);
    this.save(list);
  }
}
