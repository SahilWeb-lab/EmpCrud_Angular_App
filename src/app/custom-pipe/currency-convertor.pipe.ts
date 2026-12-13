import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConvertor',
})
export class CurrencyConvertorPipe implements PipeTransform {
  transform(amount: number, ...args: string[]): number {
    let result = amount;

    if (args.length) {
      let currency = args[0];
      if (currency === 'usd') {
        result = amount / 93;
      } else if (currency === 'eur') {
        result = amount / 101.83;
      } else if (currency === 'yen') {
        result = amount / 0.58;
      } else {
        return result;
      }
    }

    return result;
  }
}
