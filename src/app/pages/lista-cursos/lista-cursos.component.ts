import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursosService } from '../../services/cursos.service';
import { UppercasePipe } from '../../pipes/uppercase-pipe';
import { HorasPipe } from '../../pipes/horas-pipe';

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [CommonModule, UppercasePipe, HorasPipe],
  templateUrl: './lista-cursos.component.html'
})
export class ListaCursosComponent {
  cursos: any[] = [];
  constructor(private cursosService: CursosService) {}
  ngOnInit() {
    this.cursos = this.cursosService.getCursos();
  }
}