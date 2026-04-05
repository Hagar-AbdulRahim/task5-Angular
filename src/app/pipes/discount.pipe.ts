import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: true
})

export class DiscountPipe implements PipeTransform {
  transform(value: number, discountPercentage: number = 10): number {
    if (isNaN(value)) return 0;
    return value - (value * (discountPercentage / 100));
  }
}
