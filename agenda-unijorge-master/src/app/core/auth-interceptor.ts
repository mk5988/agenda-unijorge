import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from './auth';
import { API_URL } from './api';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).token();
  const urlDaApi = req.url === API_URL || req.url.startsWith(`${API_URL}/`);

  if (!token || !urlDaApi) return next(req);

  const comToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });
  return next(comToken);
};
