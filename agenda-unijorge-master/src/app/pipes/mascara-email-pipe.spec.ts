import { MascaraEmailPipe } from './mascara-email-pipe';

describe('MascaraEmailPipe', () => {
  it('create an instance', () => {
    const pipe = new MascaraEmailPipe();
    expect(pipe).toBeTruthy();
  });

  const pipe = new MascaraEmailPipe();

  it('mascara o usuário e mantém domínio', () =>
    expect(pipe.transform('joaosilva@gmail.com')).toBe('jo*******@gmail.com'));
  it('preserva formato não reconhecido e trata vazio', () => {
    expect(pipe.transform('sem-email')).toBe('sem-email');
    expect(pipe.transform('')).toBe('');
  });
});
