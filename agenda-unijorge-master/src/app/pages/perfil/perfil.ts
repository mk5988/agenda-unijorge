import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PerfilUsuario, Endereco } from '../../core/api';
import { Auth } from '../../core/auth';
import { Cep } from '../../core/cep';

@Component({
  selector: 'app-perfil',
  imports: [FormsModule, RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {
  readonly perfil = signal<PerfilUsuario | null>(null);
  readonly carregandoPerfil = signal(true);
  readonly cep = signal('40140-110');
  readonly endereco = signal<Endereco | null>(null);
  readonly erroCep = signal('');
  readonly buscandoCep = signal(false);

  constructor(private readonly auth: Auth, private readonly cepService: Cep) {}

  ngOnInit(): void {
    this.auth.perfil().subscribe({
      next: perfil => this.perfil.set(perfil),
      error: () => this.carregandoPerfil.set(false),
      complete: () => this.carregandoPerfil.set(false)
    });
  }

  buscarCep(): void {
    this.erroCep.set('');
    this.endereco.set(null);
    const digitos = this.cep().replace(/\D/g, '');
    if (digitos.length !== 8) {
      this.erroCep.set('Digite um CEP com 8 números.');
      return;
    }

    this.buscandoCep.set(true);
    this.cepService.buscar(digitos).subscribe({
      next: endereco => {
        if (endereco) this.endereco.set(endereco);
        else this.erroCep.set('CEP não encontrado. Confira os números e tente novamente.');
      },
      error: () => {
        this.erroCep.set('Não foi possível consultar o CEP agora.');
        this.buscandoCep.set(false);
      },
      complete: () => this.buscandoCep.set(false)
    });
  }
}
