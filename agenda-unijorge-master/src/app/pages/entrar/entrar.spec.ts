import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { throwError } from 'rxjs';
import { Auth } from '../../core/auth';

import { Entrar } from './entrar';

describe('Entrar', () => {
  let component: Entrar;
  let fixture: ComponentFixture<Entrar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Entrar],
      providers: [
        provideRouter([]),
        { provide: Auth, useValue: { entrar: vi.fn(() => throwError(() => new Error('Bad Request'))) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Entrar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('mostra Marlon e mapeia o alias para o usuário de demonstração', () => {
    const auth = TestBed.inject(Auth);
    expect(component.usuario()).toBe('Marlon');

    component.entrar();

    expect(auth.entrar).toHaveBeenCalledWith('emilys', 'emilyspass');
  });

  it('mostra erro e encerra carregamento após credenciais rejeitadas', () => {
    component.entrar();
    fixture.detectChanges();
    expect(component.erro()).toBe('Usuário ou senha inválidos.');
    expect(component.carregando()).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('Usuário ou senha inválidos.');
  });
});
