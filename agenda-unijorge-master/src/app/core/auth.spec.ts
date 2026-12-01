import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { authInterceptor } from './auth-interceptor';
import { Auth } from './auth';
import { API_URL } from './api';

describe('Auth', () => {
  let service: Auth;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.removeItem('token');
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(Auth);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('envia credenciais e guarda o token devolvido pelo servidor', () => {
    let tokenRecebido: string | null = null;
    service.entrar('emilys', 'emilyspass').subscribe(() => tokenRecebido = service.token());

    const request = http.expectOne(`${API_URL}/auth/login`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ username: 'emilys', password: 'emilyspass' });
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({ accessToken: 'token-assinado-pelo-servidor', id: 1, username: 'emilys', firstName: 'Emily', lastName: 'Johnson', email: 'emily@example.com' });

    expect(tokenRecebido).toBe('token-assinado-pelo-servidor');
    expect(localStorage.getItem('token')).toBe('token-assinado-pelo-servidor');
  });

  it('envia token ao perfil depois de autenticar', () => {
    service.entrar('emilys', 'emilyspass').subscribe();
    http.expectOne(`${API_URL}/auth/login`).flush({ accessToken: 'token-de-teste', id: 1, username: 'emilys', firstName: 'Emily', lastName: 'Johnson', email: 'emily@example.com' });
    service.perfil().subscribe();
    const perfil = http.expectOne(`${API_URL}/auth/me`);
    expect(perfil.request.headers.get('Authorization')).toBe('Bearer token-de-teste');
    perfil.flush({ id: 1, username: 'emilys', firstName: 'Emily', lastName: 'Johnson', email: 'emily@example.com', image: '' });
  });

  it('remove o token ao sair', () => {
    localStorage.setItem('token', 'token-de-teste');
    service.sair();
    expect(localStorage.getItem('token')).toBeNull();
    expect(service.token()).toBeNull();
  });
});
