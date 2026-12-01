import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mascaraEmail',
})
export class MascaraEmailPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';

    const separador = value.lastIndexOf('@');
    if (separador < 0) return value;
    const usuario = value.slice(0, separador);
    const dominio = value.slice(separador + 1);
    if (!usuario || !dominio) return value;
    return `${usuario.slice(0, 2)}${'*'.repeat(Math.max(0, usuario.length - 2))}@${dominio}`;
  }
}
