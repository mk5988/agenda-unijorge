import { Component } from '@angular/core';
import { Pessoa as PessoaModel } from './pessoa.model';

@Component({
  selector: 'app-pessoa',
  imports: [],
  templateUrl: './pessoa.html',
  styleUrl: './pessoa.css'
})
export class Pessoa {

  pessoas: PessoaModel[] = [
    {
      id: 1,
      nome: 'Marlon Santos',
      curso: 'Análise e Desenvolvimento de Sistemas',
      email: 'marlon@email.com',
      ativo: true,
      telefone: '71999999999',
      vinculo: 'Aluno'
    },
    {
      id: 2,
      nome: 'Ana Souza',
      curso: 'Direito',
      email: 'ana@email.com',
      ativo: true,
      telefone: '71988888888',
      vinculo: 'Aluno'
    },
    {
      id: 3,
      nome: 'Carlos Oliveira',
      curso: 'Engenharia de Software',
      email: 'carlos@email.com',
      ativo: false,
      vinculo: 'Professor'
    },
    {
      id: 4,
      nome: 'Juliana Santos',
      curso: 'Administração',
      email: 'juliana@email.com',
      ativo: true,
      telefone: '71977777777',
      vinculo: 'Funcionário'
    }
  ];

}
