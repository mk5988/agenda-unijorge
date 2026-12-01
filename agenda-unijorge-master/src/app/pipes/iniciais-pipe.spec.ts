import { IniciaisPipe } from './iniciais-pipe';

describe('IniciaisPipe', () => {
  it('create an instance', () => {
    const pipe = new IniciaisPipe();
    expect(pipe).toBeTruthy();
  });

  const pipe = new IniciaisPipe();

  it('usa primeira e última inicial', () => expect(pipe.transform('Maria da Silva Santos')).toBe('MS'));
  it('ignora conectivos e espaços excedentes', () => expect(pipe.transform(' joão guedes de brito ')).toBe('JB'));
  it('trata nome único e vazio', () => {
    expect(pipe.transform('Ana')).toBe('A');
    expect(pipe.transform('')).toBe('');
  });
  it('trata texto composto apenas por conectivos', () => expect(pipe.transform('de da e')).toBe(''));
});
