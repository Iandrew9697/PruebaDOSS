import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'uppercaseCustom', standalone: true })
export class UppercasePipe implements PipeTransform {
  transform(value: string): string {
    return (value ?? '').toUpperCase();
  }
}