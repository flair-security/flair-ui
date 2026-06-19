import { Pipe, PipeTransform } from '@angular/core';

// Bypasses Angular i18n — technical labels (IPs, ports, protocols, JA3 hashes) are never translated.
@Pipe({ name: 'technicalString', standalone: true, pure: true })
export class TechnicalStringPipe implements PipeTransform {
  transform(value: string): string {
    return value;
  }
}
