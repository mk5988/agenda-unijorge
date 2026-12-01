import { FormaPagamentoPipe } from './forma-pagamento-pipe';

describe('FormaPagamentoPipe', () => {
  it('create an instance', () => {
    const pipe = new FormaPagamentoPipe();
    expect(pipe).toBeTruthy();
  });

  const pipe = new FormaPagamentoPipe();

  it('traduz as formas de pagamento', () => {
    expect(pipe.transform('pix')).toBe('Pix');
    expect(pipe.transform('cartao')).toBe('Cartão de crédito');
    expect(pipe.transform('boleto')).toBe('Boleto');
    expect(pipe.transform('dinheiro')).toBe('Dinheiro');
    expect(pipe.transform('')).toBe('Não informado');
  });

  it('trata valor nulo', () => expect(pipe.transform(null)).toBe('Não informado'));
});
