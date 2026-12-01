import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { Participante } from '../participante.model';
import { DiasParaPipe } from '../pipes/dias-para-pipe';
import { FormaPagamentoPipe } from '../pipes/forma-pagamento-pipe';
import { IniciaisPipe } from '../pipes/iniciais-pipe';
import { MascaraEmailPipe } from '../pipes/mascara-email-pipe';
import { ResumoPipe } from '../pipes/resumo-pipe';
import { TelefonePipe } from '../pipes/telefone-pipe';
import { TituloPipe } from '../pipes/titulo-pipe';

interface Evento {
  id: number;
  titulo: string;
  descricao: string;
  data: string;
  local: string;
  vagas: number;
  valor: number;
  participantes: Participante[];
}

@Component({
  selector: 'app-eventos',
  imports: [
    DatePipe,
    UpperCasePipe,
    DecimalPipe,
    CurrencyPipe,
    DiasParaPipe,
    FormaPagamentoPipe,
    IniciaisPipe,
    MascaraEmailPipe,
    ResumoPipe,
    TelefonePipe,
    TituloPipe
  ],
  templateUrl: './eventos.html',
  styleUrl: './eventos.css',
})
export class Eventos {
  eventos: Evento[] = [
    {
      id: 1,
      titulo: 'Semana de Tecnologia',
      descricao: 'Semana de Tecnologia da Unijorge com palestras e oficinas',
      data: '2026-11-20',
      local: 'Auditorio',
      vagas: 1200,
      valor: 49.9,
      participantes: [
        { id: 1, descricao: 'Maria da Silva Santos', telefone: '71988887777', formaPagamento: 'cartao', email: 'maria.santos@gmail.com' },
        { id: 2, descricao: 'Neymar da silva Santos Junior', telefone: '(71) 3333-4444', formaPagamento: 'pix', email: 'neymar.santos@gmail.com' },
        { id: 3, descricao: 'Ana', telefone: '123', formaPagamento: null, email: 'ana@unijorge.edu.br' }
      ]
    },
    {
      id: 2,
      titulo: 'Encontro de Inovação',
      descricao: 'Encontro de inovação e pesquisa no campus',
      data: '2026-12-01',
      local: 'Campus Paralela',
      vagas: 850,
      valor: 0,
      participantes: []
    }
  ];
}
