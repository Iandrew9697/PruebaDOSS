import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'horasPipe', standalone: true })
export class HorasPipe implements PipeTransform {
  transform(value: number): string {
    return value + (value === 1 ? ' hora' : ' horas');
  }
}