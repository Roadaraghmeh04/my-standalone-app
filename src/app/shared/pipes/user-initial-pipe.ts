import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'userInitial'
})
export class UserInitialPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
