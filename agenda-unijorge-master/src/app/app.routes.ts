import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Pessoa } from './pessoa/pessoa';
import { Eventos } from './eventos/eventos';
import { NaoEncontrada } from './nao-encontrada/nao-encontrada';
import { Entrar } from './pages/entrar/entrar';
import { Perfil } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'entrar', component: Entrar },
  { path: 'perfil', component: Perfil },
  { path: 'pessoa', component: Pessoa },
  { path: 'eventos', component: Eventos },
  { path: '**', component: NaoEncontrada }
];
