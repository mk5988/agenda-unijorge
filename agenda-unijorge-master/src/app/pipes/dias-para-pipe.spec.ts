import { DiasParaPipe } from './dias-para-pipe';

describe('DiasParaPipe', () => {
  it('create an instance', () => {
    const pipe = new DiasParaPipe();
    expect(pipe).toBeTruthy();
  });

  const pipe = new DiasParaPipe();
  const hoje = new Date(2026, 10, 10);

  it('identifica hoje e amanhã', () => {
    expect(pipe.transform('2026-11-10', hoje)).toBe('Hoje');
    expect(pipe.transform('2026-11-11', hoje)).toBe('Amanhã');
  });
  it('calcula dias restantes no mês atual e próximo', () => {
    expect(pipe.transform('2026-11-20', hoje)).toBe('Faltam 10 dias');
    expect(pipe.transform('2026-12-01', hoje)).toBe('Faltam 21 dias');
  });
  it('marca data passada como encerrada', () => expect(pipe.transform('2026-11-09', hoje)).toBe('Encerrado'));
  it('trata valor vazio e data inválida', () => {
    expect(pipe.transform('', hoje)).toBe('');
    expect(pipe.transform('2026-02-30', hoje)).toBe('2026-02-30');
  });
});
