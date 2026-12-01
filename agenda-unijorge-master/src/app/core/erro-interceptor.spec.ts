import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { erroInterceptor } from './erro-interceptor';
import { Auth } from './auth';
import { API_URL } from './api';
import { HttpClient } from '@angular/common/http';

describe('erroInterceptor', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'token-falso');
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([erroInterceptor])),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('limpa o token e redireciona quando a API responde 401', () => {
    const router = TestBed.inject(Router);
    const navegar = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    let status: number | undefined;
    TestBed.inject(HttpClient).get(`${API_URL}/auth/me`).subscribe({
      error: erro => status = erro.status
    });
    TestBed.inject(HttpTestingController).expectOne(`${API_URL}/auth/me`).flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(status).toBe(401);
    expect(localStorage.getItem('token')).toBeNull();
    expect(TestBed.inject(Auth).token()).toBeNull();
    expect(navegar).toHaveBeenCalledWith(['/entrar']);
  });
});
