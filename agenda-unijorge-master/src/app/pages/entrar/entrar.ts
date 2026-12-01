import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../core/auth';

@Component({
  selector: 'app-entrar',
  imports: [FormsModule],
  templateUrl: './entrar.html',
  styleUrl: './entrar.css',
})
export class Entrar {
  readonly usuario = signal('Marlon');
  readonly senha = signal('emilyspass');
  readonly erro = signal('');
  readonly carregando = signal(false);

  constructor(
    private readonly auth: Auth,
    private readonly router: Router,
    private readonly changeDetector: ChangeDetectorRef
  ) {}

  entrar(): void {
    this.erro.set('');
    this.carregando.set(true);
    const usuarioInformado = this.usuario().trim();
    const usuarioApi = usuarioInformado.toLocaleLowerCase('pt-BR') === 'marlon'
      ? 'emilys'
      : usuarioInformado;

    this.auth.entrar(usuarioApi, this.senha()).subscribe({
      next: () => void this.router.navigate(['/perfil']),
      error: () => {
        this.erro.set('Usuário ou senha inválidos.');
        this.carregando.set(false);
        this.changeDetector.markForCheck();
      },
      complete: () => this.carregando.set(false)
    });
  }
}
