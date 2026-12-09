import { Component } from '@angular/core';
import { IDispositivo } from '../interfaces/i-dispositivo';

const VITA_ATTESA_ANNI_COSTANTE = 6;

@Component({
  imports: [],
  selector: 'app-scheda-dispositivo',
  styleUrl: './scheda-dispositivo.css',
  templateUrl: './scheda-dispositivo.html',
})
export class SchedaDispositivo {

  private readonly VITA_ATTESA_ANNI = 6;

  dispositivo: IDispositivo = {
    id: 1,
    inventario: 'INV-0101',
    tipo: 'notebook',
    marca: 'Lenovo',
    modello: 'ThinkPad L14',
    anno: 2023,
    stato: 'in prestito'
  }

  percentualeVita(): number {
    const anniTrascorsi = new Date().getFullYear() - this.dispositivo.anno;
    const percentuale = (anniTrascorsi / this.VITA_ATTESA_ANNI) * 100;
    return Math.min(100, Math.max(0, Math.round(percentuale)));
  }
}
