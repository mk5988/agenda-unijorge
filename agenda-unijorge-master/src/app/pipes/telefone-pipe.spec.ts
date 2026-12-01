import { TelefonePipe } from './telefone-pipe';

describe('TelefonePipe', () => {
  it('create an instance', () => {
    const pipe = new TelefonePipe();
    expect(pipe).toBeTruthy();
  });

  const pipe = new TelefonePipe();

  it('formata celular', () => expect(pipe.transform('71988887777')).toBe('(71) 98888-7777'));
  it('formata telefone fixo', () => expect(pipe.transform('7133334444')).toBe('(71) 3333-4444'));
  it('reformata telefone já formatado', () => expect(pipe.transform('(71) 98888-7777')).toBe('(71) 98888-7777'));
  it('devolve formato não reconhecido', () => expect(pipe.transform('123')).toBe('123'));
  it('trata nulo e vazio', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform('')).toBe('');
  });
});
