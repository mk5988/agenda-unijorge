import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'resumo',
})
export class ResumoPipe implements PipeTransform {
  transform(value: string | null | undefined, limite: number = 30): string {
    if (!value) return '';
    if (value.length <= limite) return value;

    const trecho = value.slice(0, Math.max(0, limite - 1));
    const ultimoEspaco = trecho.lastIndexOf(' ');
    const semQuebrarPalavra = ultimoEspaco > 0 ? trecho.slice(0, ultimoEspaco) : trecho;
    return `${semQuebrarPalavra.trimEnd()}…`;
  }
}
