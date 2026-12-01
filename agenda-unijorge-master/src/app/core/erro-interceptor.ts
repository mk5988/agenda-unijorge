import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { API_URL } from './api';
import { Auth } from './auth';

export const erroInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const router = inject(Router);
  const urlDaApi = req.url === API_URL || req.url.startsWith(`${API_URL}/`);

  return next(req).pipe(
    catchError((erro: HttpErrorResponse) => {
      if (erro.status === 401 && urlDaApi) {
        auth.sair();
        void router.navigate(['/entrar']);
      }
      return throwError(() => erro);
    })
  );
};
