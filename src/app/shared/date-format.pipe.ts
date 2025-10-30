import { Pipe, PipeTransform } from '@angular/core';

@Pipe({name: 'fechaCorta'})
export class DateFormatPipe implements PipeTransform {
  transform(value: string | Date): string {
    const d = new Date(value);
    return d.toLocaleString();
  }
}
