import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonButtons, IonIcon, IonBadge, IonLabel, IonItem,
  IonCard, IonCardContent, IonNote, IonList, IonChip
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  closeOutline, bookOutline, codeOutline, linkOutline,
  ribbonOutline, informationCircleOutline
} from 'ionicons/icons';
import { Materia, AREA_LABELS, AREA_COLORS } from './pensum.model';

@Component({
  selector: 'app-materia-detail',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    IonButtons, IonIcon, IonBadge, IonLabel, IonItem,
    IonCard, IonCardContent, IonNote, IonList, IonChip
  ],
  template: `
    <ion-header>
      <ion-toolbar [style.--background]="colorFondo" [style.--color]="'white'">
        <ion-buttons slot="start">
          <ion-button (click)="cerrar.emit()" fill="clear" style="--color: white;">
            <ion-icon slot="icon-only" name="close-outline"></ion-icon>
          </ion-button>
        </ion-buttons>
        <ion-title style="font-size: 15px;">Detalle de materia</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content *ngIf="materia" style="--padding-top: 0;">

      <!-- Banner superior -->
      <div [style.background]="colorFondo"
           style="padding: 24px 20px 32px; color: white; position: relative; overflow: hidden;">
        <div style="position: absolute; right: -20px; top: -20px; width: 120px; height: 120px;
                    border-radius: 50%; background: rgba(255,255,255,0.08);"></div>
        <div style="position: absolute; right: 30px; bottom: -30px; width: 80px; height: 80px;
                    border-radius: 50%; background: rgba(255,255,255,0.06);"></div>

        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
          <div style="background: rgba(255,255,255,0.2); border-radius: 10px; padding: 10px; display: flex; align-items: center; justify-content: center;">
            <ion-icon [name]="getAreaIcon(materia.area)" style="font-size: 28px; color: white;"></ion-icon>
          </div>
          <div>
            <div style="font-size: 11px; opacity: 0.8; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 2px;">
              {{ materia.codigo }}
            </div>
            <div style="font-size: 17px; font-weight: 700; line-height: 1.3;">{{ materia.nombre }}</div>
          </div>
        </div>

        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px;">
          <span style="background: rgba(255,255,255,0.2); border-radius: 20px; padding: 4px 12px; font-size: 12px; font-weight: 600;">
            {{ materia.creditos }} crédito{{ materia.creditos !== 1 ? 's' : '' }}
          </span>
          <span style="background: rgba(255,255,255,0.2); border-radius: 20px; padding: 4px 12px; font-size: 12px;">
            {{ AREA_LABELS[materia.area] }}
          </span>
        </div>
      </div>

      <!-- Cuerpo -->
      <div style="padding: 16px;">

        <!-- Descripción -->
        <ion-card style="margin: 0 0 16px; border-radius: 12px; box-shadow: none; border: 0.5px solid var(--ion-color-light-shade);">
          <ion-card-content>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
              <ion-icon name="information-circle-outline" [style.color]="colorFondo" style="font-size: 20px;"></ion-icon>
              <span style="font-weight: 600; font-size: 14px;">Descripción</span>
            </div>
            <p style="font-size: 14px; line-height: 1.7; color: var(--ion-color-dark); margin: 0;">
              {{ materia.descripcion }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Prerrequisito -->
        <ion-card *ngIf="materia.prereq"
          style="margin: 0 0 16px; border-radius: 12px; box-shadow: none; border: 0.5px solid var(--ion-color-warning-shade);">
          <ion-card-content>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
              <ion-icon name="link-outline" color="warning" style="font-size: 20px;"></ion-icon>
              <span style="font-weight: 600; font-size: 14px; color: var(--ion-color-warning-shade);">Prerrequisito</span>
            </div>
            <p style="font-size: 14px; margin: 0; color: var(--ion-color-dark);">
              Código: <strong>{{ materia.prereq }}</strong>
            </p>
            <p style="font-size: 12px; color: var(--ion-color-medium); margin: 4px 0 0;">
              Debes haber aprobado esta materia antes de cursarla.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Sin prerrequisito -->
        <ion-card *ngIf="!materia.prereq"
          style="margin: 0 0 16px; border-radius: 12px; box-shadow: none; border: 0.5px solid var(--ion-color-success-shade);">
          <ion-card-content>
            <div style="display: flex; align-items: center; gap: 8px;">
              <ion-icon name="ribbon-outline" color="success" style="font-size: 20px;"></ion-icon>
              <span style="font-size: 14px; color: var(--ion-color-success-shade);">Sin prerrequisitos — puede cursarse libremente.</span>
            </div>
          </ion-card-content>
        </ion-card>

      </div>
    </ion-content>
  `,
})
export class MateriaDetailComponent {
  @Input() materia: Materia | null = null;
  @Input() colorFondo = '#1a3a6e';

  cerrar = new (class extends EventTarget {
    emit() { this.dispatchEvent(new Event('emit')); }
  })();

  readonly AREA_LABELS = AREA_LABELS;

  constructor() {
    addIcons({ closeOutline, bookOutline, codeOutline, linkOutline, ribbonOutline, informationCircleOutline });
  }

  getAreaIcon(area: string): string {
    const icons: Record<string, string> = {
      matematica: 'calculator-outline', programacion: 'code-slash-outline',
      redes: 'wifi-outline', sistemas: 'desktop-outline', fisica: 'flash-outline',
      humanidades: 'people-outline', empresa: 'briefcase-outline',
      seguridad: 'shield-outline', electiva: 'help-circle-outline',
    };
    return icons[area] ?? 'book-outline';
  }
}
