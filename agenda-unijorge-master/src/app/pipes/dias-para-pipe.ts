import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'diasPara',
})
export class DiasParaPipe implements PipeTransform {
  transform(data: string | null | undefined, hoje: Date = new Date()): string {
    if (!data) return '';

    const [ano, mes, dia] = data.split('-').map(Number);
    if (!ano || !mes || !dia) return data;

    const dataEvento = Date.UTC(ano, mes - 1, dia);
    const eventoUtc = new Date(dataEvento);
    if (eventoUtc.getUTCFullYear() !== ano || eventoUtc.getUTCMonth() !== mes - 1 || eventoUtc.getUTCDate() !== dia) {
      return data;
    }

    const hojeUtc = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    const diferenca = Math.round((dataEvento - hojeUtc) / 86_400_000);
    if (diferenca < 0) return 'Encerrado';
    if (diferenca === 0) return 'Hoje';
    if (diferenca === 1) return 'Amanhã';
    return `Faltam ${diferenca} dias`;
  }
}
