// app.component.ts
import { Component, OnInit } from '@angular/core';
import { ContactService } from '../contact.service';
import { Contact } from './contact.interface';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ListeContactsComponent,
    FormulaireContactComponent,
    StatsContactsComponent
  ],
  template: `
    <div class="app-wrapper">
      <h1>📇 Gestionnaire de Contacts — Angular 20</h1>

      <!-- Statistiques en haut (singleton service) -->
      <app-stats-contacts></app-stats-contacts>

      <!-- Formulaire d'ajout -->
      <app-formulaire-contact
        (contactAjoute)="onContactAjoute($event)">
      </app-formulaire-contact>

      <!-- Liste des contacts -->
      <app-liste-contacts></app-liste-contacts>
    </div>
  `,
  styles: [`
    .app-wrapper {
      max-width: 960px;
      margin: 0 auto;
      padding: 24px 16px;
      font-family: Arial, sans-serif;
    }
    h1 {
      color: #1976D2;
      border-bottom: 2px solid #1976D2;
      padding-bottom: 8px;
      margin-bottom: 20px;
    }
  `]
})
export class AppComponent implements OnInit {

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    console.log('✅ App initialisée. Contacts :', this.contactService.getAll().length);
  }

  onContactAjoute(contact: Contact): void {
    this.contactService.ajouter(contact);
  }
}