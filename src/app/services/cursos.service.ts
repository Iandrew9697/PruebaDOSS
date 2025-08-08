import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CursosService {
  private cursos: any[] = [];
  getCursos() { return this.cursos; }
  agregarCurso(curso: any) { this.cursos.push(curso); }
}