import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'navigation1'
})
export class Navigation1Pipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
