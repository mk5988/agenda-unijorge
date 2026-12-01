import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titulo',
})
export class TituloPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value?.trim()) return '';

    const conectivos = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'ao', 'aos', 'à', 'às']);
    return value.trim().toLocaleLowerCase('pt-BR').split(/\s+/).map((palavra, indice) => {
      if (indice > 0 && conectivos.has(palavra)) return palavra;
      return palavra.charAt(0).toLocaleUpperCase('pt-BR') + palavra.slice(1);
    }).join(' ');
  }
}
