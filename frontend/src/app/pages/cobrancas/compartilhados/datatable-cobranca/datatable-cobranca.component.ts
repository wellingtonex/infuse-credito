import {CommonModule, CurrencyPipe, DatePipe, KeyValuePipe} from '@angular/common';
import {Component, computed, input, model, output} from '@angular/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import {MatSortModule, Sort} from '@angular/material/sort';
import {MatTableModule} from '@angular/material/table';
import {MatIconModule} from '@angular/material/icon';
import {MatCheckboxChange, MatCheckboxModule,} from '@angular/material/checkbox';
import {CpfCnpjPipe} from '../../../../compartilhados/cpf-cnpj.pipe';
import {StatusCobrancaDirective} from '../status-cobranca.directive';
import {Cobranca, CobrancaActionsEnum, CobrancaPage} from '../../cobranca';
import {DataTableEvent} from '../../../../compartilhados/datatable-event';
import {SelectionModel} from '@angular/cdk/collections';
import {MatSelectModule} from '@angular/material/select';

const COLUMN_SELECT = 'select';
@Component({
  selector: 'app-datatable-cobranca',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatDatepickerModule,
    MatSortModule,
    DatePipe,
    CurrencyPipe,
    StatusCobrancaDirective,
    CpfCnpjPipe,
    MatIconModule,
    MatCheckboxModule,
    KeyValuePipe,
    MatSelectModule,
  ],
  templateUrl: './datatable-cobranca.component.html',
  styleUrl: './datatable-cobranca.component.scss',
})
export class DatatableCobrancaComponent {
  protected readonly CobrancaActionsEnum = CobrancaActionsEnum;
  cobrancaPage = input.required<CobrancaPage>();
  refresh = output<DataTableEvent>();
  openDetail = output<Cobranca>();
  actions = CobrancaActionsEnum;
  actionSelecionada = model<CobrancaActionsEnum>(
    CobrancaActionsEnum.ACOES_DISPONIVEIS
  );
  cobrancasSelecionadas = model(new SelectionModel<Cobranca>(true, []));

  colums = [
    'processo.numeroProcessoCobrancaDetran',
    'debito.descricao',
    'veiculo.contribuinte.cpfCnpj',
    'veiculo.placa',
    'debito.valor',
    'debito.dataPrescricao',
    'status',
    'detalhes',
  ];

  readonly isAllSelected = computed(() => {
    const numSelected = this.cobrancasSelecionadas().selected.length;
    const numRows = this.cobrancaPage().conteudo.length;
    return numSelected === numRows;
  });

  readonly displayedColumns = computed(() => {
    if (this.actionSelecionada() !=  CobrancaActionsEnum.ACOES_DISPONIVEIS) {
      return [COLUMN_SELECT, ...this.colums];
    } else {
      return this.colums;
    }
  });

  onRefresh(
    pageEvent: PageEvent = { length: 0, pageIndex: 0, pageSize: 5 },
    sort: Sort = { active: '', direction: '' }
  ) {
    this.refresh.emit({ pageEvent, sort });
  }

  onSortChange(sort: Sort) {
    const pageEvent: PageEvent = {
      length: 0,
      pageIndex: 0,
      pageSize: this.cobrancaPage().tamanho,
    };
    this.onRefresh(pageEvent, sort);
  }

  onOpenDetail(cobranca: Cobranca) {
    this.openDetail.emit(cobranca);
  }

  toggleAllRows() {
    if (this.isAllSelected()) {
      this.cobrancasSelecionadas.set(new SelectionModel<Cobranca>(true, []));
    } else {
      this.cobrancasSelecionadas.set(
        new SelectionModel<Cobranca>(true, this.cobrancaPage().conteudo)
      );
    }
  }

  onChangeCheck(event: MatCheckboxChange, cobrancaSelecionada: Cobranca) {
    if (event.checked) {
      this.cobrancasSelecionadas().select(cobrancaSelecionada);
      this.cobrancasSelecionadas.update((current) => {
        return new SelectionModel<Cobranca>(true, [
          ...current.selected,
        ]);
      });
    } else {
      this.cobrancasSelecionadas.update((current) => {
        current.deselect(cobrancaSelecionada);
        return new SelectionModel<Cobranca>(true, [
          ...current.selected,
        ]);
      });
    }
  }
}
