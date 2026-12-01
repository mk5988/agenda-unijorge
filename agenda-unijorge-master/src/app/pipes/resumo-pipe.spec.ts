import { ResumoPipe } from './resumo-pipe';

describe('ResumoPipe', () => {
  it('create an instance', () => {
    const pipe = new ResumoPipe();
    expect(pipe).toBeTruthy();
  });

  const pipe = new ResumoPipe();

  it('usa 30 caracteres por padrão e não parte palavras', () =>
    expect(pipe.transform('Semana de Tecnologia da Unijorge com palestras e oficinas'))
      .toBe('Semana de Tecnologia da…'));
  it('aceita limite como parâmetro', () =>
    expect(pipe.transform('Semana de Tecnologia da Unijorge com palestras e oficinas', 40))
      .toBe('Semana de Tecnologia da Unijorge com…'));
  it('mantém texto curto e trata vazio', () => {
    expect(pipe.transform('Agenda')).toBe('Agenda');
    expect(pipe.transform('')).toBe('');
  });
});
