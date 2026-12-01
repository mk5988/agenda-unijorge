import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_URL, PerfilUsuario, RespostaLogin } from './api';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly tokenAtual = signal<string | null>(this.lerToken());
  readonly token = this.tokenAtual.asReadonly();

  constructor(private readonly http: HttpClient) {}

  entrar(usuario: string, senha: string): Observable<RespostaLogin> {
    return this.http.post<RespostaLogin>(`${API_URL}/auth/login`, {
      username: usuario,
      password: senha
    }).pipe(
      tap(resposta => {
        const token = resposta.accessToken ?? resposta.token;
        if (token) {
          localStorage.setItem('token', token);
          this.tokenAtual.set(token);
        }
      })
    );
  }

  perfil(): Observable<PerfilUsuario> {
    return this.http.get<PerfilUsuario>(`${API_URL}/auth/me`);
  }

  sair(): void {
    localStorage.removeItem('token');
    this.tokenAtual.set(null);
  }

  private lerToken(): string | null {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem('token');
  }
}
