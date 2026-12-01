import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { authInterceptor } from './auth-interceptor';
import { Cep } from './cep';

describe('Cep', () => {
  let service: Cep;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.setItem('token', 'token-de-teste');
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(Cep);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem('token');
  });

  it('normaliza o CEP e traduz o DTO sem enviar token', () => {
    let resultado: unknown;
    service.buscar('40140-110').subscribe(endereco => resultado = endereco);

    const request = http.expectOne('https://viacep.com.br/ws/40140110/json/');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({ logradouro: 'Avenida Sete de Setembro', bairro: 'Barra', localidade: 'Salvador', uf: 'BA', cep: '40140-110' });

    expect(resultado).toEqual({ rua: 'Avenida Sete de Setembro', bairro: 'Barra', cidade: 'Salvador', uf: 'BA', cep: '40140-110' });
  });

  it('retorna null quando ViaCEP responde que não encontrou o CEP', () => {
    let resultado: unknown = 'pendente';
    service.buscar('99999-999').subscribe(endereco => resultado = endereco);
    http.expectOne('https://viacep.com.br/ws/99999999/json/').flush({ erro: 'true' });
    expect(resultado).toBeNull();
  });
});
