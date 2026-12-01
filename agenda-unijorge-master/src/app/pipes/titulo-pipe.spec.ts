import { TituloPipe } from './titulo-pipe';

describe('TituloPipe', () => {
  it('create an instance', () => {
    const pipe = new TituloPipe();
    expect(pipe).toBeTruthy();
  });

  const pipe = new TituloPipe();

  it('mantém palavras de ligação em minúsculas', () =>
    expect(pipe.transform('semana de tecnologia da unijorge')).toBe('Semana de Tecnologia da Unijorge'));
  it('capitaliza palavras de ligação no início', () =>
    expect(pipe.transform('DE VOLTA AO CAMPUS')).toBe('De Volta ao Campus'));
  it('trata entrada só com espaços', () => expect(pipe.transform(' ')).toBe(''));
});
