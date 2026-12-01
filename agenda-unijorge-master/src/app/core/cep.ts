import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Endereco, ViaCepDTO } from './api';

@Injectable({
  providedIn: 'root',
})
export class Cep {
  constructor(private readonly http: HttpClient) {}

  buscar(cep: string): Observable<Endereco | null> {
    const digitos = cep.replace(/\D/g, '');

    return this.http.get<ViaCepDTO>(`https://viacep.com.br/ws/${digitos}/json/`).pipe(
      map(dto => dto.erro
        ? null
        : {
            rua: dto.logradouro,
            bairro: dto.bairro,
            cidade: dto.localidade,
            uf: dto.uf,
            cep: dto.cep
          })
    );
  }
}
