import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { authInterceptor } from './auth-interceptor';
import { Auth } from './auth';
import { API_URL } from './api';

describe('authInterceptor', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'crachá');
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()]
    });
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    TestBed.inject(Auth).sair();
  });

  it('anexa bearer apenas nas chamadas do DummyJSON', () => {
    const http = TestBed.inject(HttpClient);
    http.get(`${API_URL}/auth/me`).subscribe();
    http.get('https://viacep.com.br/ws/40140110/json/').subscribe();

    const perfil = TestBed.inject(HttpTestingController).expectOne(`${API_URL}/auth/me`);
    const cep = TestBed.inject(HttpTestingController).expectOne('https://viacep.com.br/ws/40140110/json/');
    expect(perfil.request.headers.get('Authorization')).toBe('Bearer crachá');
    expect(cep.request.headers.has('Authorization')).toBe(false);
    perfil.flush({});
    cep.flush({});
  });
});
