import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CursosService } from '../../services/cursos.service';
import { HorasPipe } from '../../pipes/horas-pipe';

@Component({
  selector: 'app-crear-curso',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HorasPipe],
  templateUrl: './crear-curso.component.html'
})
export class CrearCursoComponent {
  cursoForm: FormGroup;

  constructor(private fb: FormBuilder, private cursosService: CursosService) {
    this.cursoForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      duracion: [1, [Validators.required, Validators.min(1)]],
      profesor: ['', Validators.required],
      categoria: ['', Validators.required],
      fechaInicio: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.cursoForm.valid) {
      this.cursosService.agregarCurso(this.cursoForm.value);
      alert('Curso agregado correctamente');
      this.cursoForm.reset();
    }
  }
}