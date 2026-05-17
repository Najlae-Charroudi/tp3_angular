/*import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../../survole.directive';
import { HighlightDirective } from '../../highlight.directive';
import { InitialesPipe } from '../initiales-pipe';

@Component({
selector: 'app-liste-contacts',
standalone: true,
imports: [CommonModule, SurvolDirective, HighlightDirective , InitialesPipe],
templateUrl: './liste-contacts.html',
})
export class ListeContactsComponent implements OnInit {
contacts: Contact[] = [];
filtreActif: boolean | null = null;
today = new Date();
// Proprieté calculée : retourne la liste filtrée
get contactsFiltres(): Contact[] {
if (this.filtreActif === null) return this.contacts;
return this.contacts.filter(c => c.actif === this.filtreActif);
}
ngOnInit(): void {
this.contacts = [
{ nom: 'Ahmed Benali', email: 'ahmed@ma', actif: true, score: 16, role: 'admin' },
{ nom: 'Sara Alami', email: 'sara@ma', actif: false, score: 8, role: 'user' },
{ nom: 'Omar Tazi', email: 'omar@ma', actif: true, score: 18, role: 'admin' },
{ nom: 'Laila Rami', email: 'laila@ma', actif: true, score: 11, role: 'guest' },
{ nom: 'Youssef El', email: 'youssef@ma',actif:false, score: 6, role: 'user' },
];
}
}
@Component({
selector: 'app-stats-contacts',
standalone: true,
imports: [CommonModule],
templateUrl: '../stats-contacts/stats-contacts.html',})
export class StatsContactsComponent {
@Input() contacts: Contact[] = [];
get totalActifs(): number {
return this.contacts.filter(c => c.actif).length;
}
get tauxActivite(): number {
if (this.contacts.length === 0) return 0;
return Math.round((this.totalActifs / this.contacts.length) * 100);
}
get scoreMoyen(): number {
if (this.contacts.length === 0) return 0;
const total = this.contacts.reduce((sum, c) => sum + c.score, 0);
return Math.round(total / this.contacts.length);
}
// Couleur dynamique selon le taux d'activité
get couleurBarre(): string {
if (this.tauxActivite >= 70) return '#4CAF50';
if (this.tauxActivite >= 40) return '#FF9800';
return '#F44336';
}
}
*/
// liste-contacts.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../contact.service';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../../survole.directive';

import { HighlightDirective } from '../../highlight.directive';
import { InitialesPipe } from '../initiales-pipe';
import { MentionPipe } from '../mention-pipe';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, SurvolDirective, HighlightDirective, InitialesPipe, MentionPipe],
  templateUrl: './liste-contacts.html',
  styleUrls: ['./liste-contacts.css']
})
export class ListeContactsComponent implements OnInit {

  contacts: Contact[] = [];
  filtreActif: boolean | null = null;
  today: Date = new Date();

  // Propriété calculée : retourne la liste filtrée
  get contactsFiltres(): Contact[] {
    if (this.filtreActif === null) return this.contacts;
    return this.contacts.filter(c => c.actif === this.filtreActif);
  }

  constructor(public contactService: ContactService) {}

  ngOnInit(): void {
    this.contacts = this.contactService.getAll();
  }

  supprimer(email: string): void {
    this.contactService.supprimer(email);
    this.contacts = this.contactService.getAll();
  }

  toggleActif(email: string): void {
    this.contactService.toggleActif(email);
    this.contacts = this.contactService.getAll();
  }
}