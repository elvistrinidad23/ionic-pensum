import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonIcon, IonSearchbar, IonText,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  schoolOutline, bookOutline,
  chevronDownOutline, chevronUpOutline,
  informationCircleOutline, closeOutline, searchOutline,
  checkmarkCircleOutline, alertCircleOutline,
  codeSlashOutline, wifiOutline, desktopOutline, calculatorOutline,
  flashOutline, peopleOutline, briefcaseOutline, shieldOutline,
  helpCircleOutline,
} from 'ionicons/icons';

import { PensumService } from './pensum.service';
import { Materia, Cuatrimestre, AREA_LABELS, AREA_COLORS } from './pensum.model';

@Component({
  selector: 'app-pensum',
  templateUrl: './pensum.page.html',
  styleUrls: ['./pensum.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonIcon, IonSearchbar, IonText,
  ],
})
export class PensumPage implements OnInit {

  busqueda = '';
  cuatrimestresFiltrados: Cuatrimestre[] = [];
  expandidos: Set<number> = new Set();
  materiaSeleccionada: Materia | null = null;
  modalAbierto = false;

  readonly AREA_LABELS = AREA_LABELS;
  readonly AREA_COLORS = AREA_COLORS;

  constructor(public svc: PensumService) {
    addIcons({
      schoolOutline, bookOutline,
      chevronDownOutline, chevronUpOutline,
      informationCircleOutline, closeOutline, searchOutline,
      checkmarkCircleOutline, alertCircleOutline,
      codeSlashOutline, wifiOutline, desktopOutline, calculatorOutline,
      flashOutline, peopleOutline, briefcaseOutline, shieldOutline,
      helpCircleOutline,
    });
  }

  ngOnInit(): void {
    this.cuatrimestresFiltrados = [...this.svc.cuatrimestres];
  }

  toggleCuatrimestre(num: number): void {
    if (this.expandidos.has(num)) {
      this.expandidos.delete(num);
    } else {
      this.expandidos.add(num);
    }
  }

  isExpandido(num: number): boolean {
    return this.expandidos.has(num);
  }

  onBuscar(event: CustomEvent): void {
    const q = (event.detail.value ?? '').toLowerCase().trim();
    this.busqueda = q;
    if (!q) {
      this.cuatrimestresFiltrados = [...this.svc.cuatrimestres];
      return;
    }
    this.cuatrimestresFiltrados = this.svc.cuatrimestres
      .map(c => ({
        ...c,
        materias: c.materias.filter(m =>
          m.nombre.toLowerCase().includes(q) ||
          m.codigo.toLowerCase().includes(q) ||
          AREA_LABELS[m.area].toLowerCase().includes(q)
        ),
      }))
      .filter(c => c.materias.length > 0);

    if (q) {
      this.cuatrimestresFiltrados.forEach(c => this.expandidos.add(c.numero));
    }
  }

  abrirMateria(materia: Materia, event: Event): void {
    event.stopPropagation();
    this.materiaSeleccionada = materia;
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
    this.materiaSeleccionada = null;
  }

  getAreaIcon(area: string): string {
    const icons: Record<string, string> = {
      matematica:   'calculator-outline',
      programacion: 'code-slash-outline',
      redes:        'wifi-outline',
      sistemas:     'desktop-outline',
      fisica:       'flash-outline',
      humanidades:  'people-outline',
      empresa:      'briefcase-outline',
      seguridad:    'shield-outline',
      electiva:     'help-circle-outline',
    };
    return icons[area] ?? 'book-outline';
  }

  getCuatrimestreColor(materia: Materia): string {
    const cuatri = this.svc.cuatrimestres.find(c =>
      c.materias.some(m => m.codigo === materia.codigo)
    );
    return cuatri?.color ?? '#1a3a6e';
  }

  trackByCuatri(_i: number, c: Cuatrimestre): number { return c.numero; }
  trackByMateria(_i: number, m: Materia): string { return m.codigo; }
}
