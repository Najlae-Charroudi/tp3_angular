// formulaire-contact.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire-contact.html',
  styleUrls: ['./formulaire-contact.css']
})
export class FormulaireContactComponent {

  // Émet le nouveau contact vers le parent (AppComponent)
  @Output() contactAjoute = new EventEmitter<Contact>();

  // Modèle du formulaire
  nouveauContact: Contact = {
    nom:   '',
    email: '',
    actif:  true,
    score:  10,
    role:  'user'
  };

  erreur: string = '';

  onSubmit(): void {
    // Validation simple
    if (!this.nouveauContact.nom.trim() || !this.nouveauContact.email.trim()) {
      this.erreur = 'Le nom et l\'email sont obligatoires.';
      return;
    }
    this.erreur = '';
    // Émettre le contact
    this.contactAjoute.emit({ ...this.nouveauContact });
    // Réinitialiser le formulaire
    this.nouveauContact = { nom: '', email: '', actif: true, score: 10, role: 'user' };
  }
}