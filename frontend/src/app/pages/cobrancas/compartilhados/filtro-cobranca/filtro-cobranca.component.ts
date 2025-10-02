import { CommonModule, DatePipe } from '@angular/common';
import {
  Component,
  computed,
  effect,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { NgxMaskDirective } from 'ngx-mask';
import { FiltroCobranca, FiltroCobrancaRequest } from '../../cobranca';
import { filtroVazio, todosFiltros } from '../../filtros';

@Component({
  selector: 'app-filtro-cobranca',
  imports: [
    CommonModule,
    MatListModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    NgxMaskDirective,
    MatDatepickerModule,
    DatePipe,
  ],
  templateUrl: './filtro-cobranca.component.html',
  styleUrl: './filtro-cobranca.component.scss',
})
export class FiltroCobrancaComponent {
  protected readonly PRESCRICAO_DEBITO = 'prescricaoDebito';
  protected readonly DATA_INICIO_PRESCRICAO = 'dataInicioPrescricao';
  protected readonly DATA_FIM_PRESCRICAO = 'dataFimPrescricao';
  consulta = output<void>();

  filtroSelecionado = signal<FiltroCobranca>(filtroVazio);
  filtrosAdicionados = model<FiltroCobrancaRequest[]>([]);
  todosFiltrosPossiveis = todosFiltros;
  nomeFiltroSelecionado = model<string>('');

  campoBuscaDisabled = computed(() => {
    return !this.nomeFiltroSelecionado();
  });

  constructor() {
    effect(() => {
      let filtroSelecionado = todosFiltros.filter(
        (filtro) => filtro.nome == this.nomeFiltroSelecionado()
      )[0];

      if (filtroSelecionado) {
        this.filtroSelecionado.set(filtroSelecionado);
      } else {
        this.filtroSelecionado.set(filtroVazio);
      }
    });
  }

  consultar(form: NgForm) {
    if (form.valid) {
      this.addFiltro();
    }
    this.consulta.emit();
  }

  addFiltro() {
    if (this.nomeFiltroSelecionado() === 'prescricaoDebito') {
      if (this.filtroSelecionado().dataInicioPrescricao) {
        this.addFiltroCobranca({
          label: 'Data inicio',
          nome: 'dataInicioPrescricao',
          valor: this.filtroSelecionado().dataInicioPrescricao,
        });
      }

      if (this.filtroSelecionado().dataFinalPrescricao) {
        this.addFiltroCobranca({
          label: 'Data fim',
          nome: 'dataFimPrescricao',
          valor: this.filtroSelecionado().dataFinalPrescricao,
        });
      }
    } else {
      if (this.filtroSelecionado().valor) {
        this.addFiltroCobranca({
          label: this.filtroSelecionado().label,
          nome: this.filtroSelecionado().nome,
          valor: this.filtroSelecionado().valor,
        });
      }
    }
    this.filtroSelecionado.update((filtroSelecionado) => {
      filtroSelecionado.valor = '';
      filtroSelecionado.dataFinalPrescricao = undefined;
      filtroSelecionado.dataInicioPrescricao = undefined;
      return filtroSelecionado;
    });
    // this.nomeFiltroSelecionado.set('');
  }

  addFiltroCobranca(filtroCobrancaRequest: FiltroCobrancaRequest) {
    const filtroExistente = this.filtrosAdicionados().find(
      (filtro) => filtro.nome === filtroCobrancaRequest.nome
    );

    if (filtroExistente) {
      this.filtrosAdicionados.update((filtros) =>
        filtros.map((filtro) =>
          filtro.nome === filtroCobrancaRequest.nome
            ? { ...filtroCobrancaRequest }
            : filtro
        )
      );
    } else {
      this.filtrosAdicionados.update((filtros) => [
        ...filtros,
        filtroCobrancaRequest,
      ]);
    }
  }

  removerFiltro(nomeFiltro: string) {
    this.filtrosAdicionados.update((filtros) => {
      return filtros.filter((filtro) => filtro.nome !== nomeFiltro);
    });
  }
}
