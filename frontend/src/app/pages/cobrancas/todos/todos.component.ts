import { StatusCobrancaEnum } from '../cobranca';
import {
  Component,
  inject,
  OnInit,
  model,
  effect,
} from '@angular/core';
import {
  Cobranca,
  CobrancaActionsEnum,
  CobrancaPage,
  FiltroCobrancaRequest,
} from '../cobranca';
import { CommonModule } from '@angular/common';
import { PainelComponent } from '../../../compartilhados/painel/painel.component';
import { CobrancaService } from '../cobranca.service';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { Observable } from 'rxjs';
import { FiltroCobrancaComponent } from '../compartilhados/filtro-cobranca/filtro-cobranca.component';
import { DatatableCobrancaComponent } from '../compartilhados/datatable-cobranca/datatable-cobranca.component';
import { DataTableEvent } from '../../../compartilhados/datatable-event';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DetalheCobrancaModalComponent } from '../compartilhados/detalhe-cobranca-modal/detalhe-cobranca-modal.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { environment } from '../../../../environments/environment';
import { Paginacao } from '../../../compartilhados/paginacao';
import { SelectionModel } from '@angular/cdk/collections';

@Component({
  selector: 'app-todos',
  imports: [
    CommonModule,
    PainelComponent,
    FiltroCobrancaComponent,
    DatatableCobrancaComponent,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.scss',
})
export class TodosComponent implements OnInit {
  private readonly cobrancaService = inject(CobrancaService);
  private readonly dialog = inject(MatDialog);
  actionSelecionada = model<CobrancaActionsEnum>(
    CobrancaActionsEnum.ACOES_DISPONIVEIS
  );
  filtrosAdicionados = model<FiltroCobrancaRequest[]>([]);
  cobrancasSelecionadas = model(new SelectionModel<Cobranca>(true, []));

  dialogRef!: MatDialogRef<DetalheCobrancaModalComponent, any>;
  CobrancaActionsEnum = CobrancaActionsEnum;

  cobrancaPage: CobrancaPage = {
    conteudo: [],
    total: 0,
    pagina: 0,
    // @ts-ignore
    tamanho: environment.tamanhoPagina,
  };

  constructor() {
    effect(() => {
      console.log('actionSelecionada',  this.actionSelecionada());
      switch (this.actionSelecionada()) {
        case CobrancaActionsEnum.ENVIAR_AVISO_COBRANCA:
          this.consultar(StatusCobrancaEnum.AVISO_COBRANCA);
          break;
        case CobrancaActionsEnum.INSCREVER_DIVIDA_ATIVA:
          this.consultar(StatusCobrancaEnum.NOTIFICADO);
          break;
        default:
          this.consultar();
      }
    });
  }

  ngOnInit() {
    this.consultar();
  }

  consultar(...status: StatusCobrancaEnum[]) {
    let pageEvent: PageEvent = {
      length: 0,
      pageIndex: 0,
      pageSize: this.cobrancaPage.tamanho,
    };
    let sort: Sort = { active: 'id', direction: 'asc' };
    this.refresh({ pageEvent, sort }, ...status);
  }

  refresh(datatabeleEvent: DataTableEvent, ...status: StatusCobrancaEnum[]) {
    let pagincao = Paginacao.with(
      datatabeleEvent.pageEvent.pageIndex,
      datatabeleEvent.pageEvent.pageSize,
      datatabeleEvent.sort.active,
      datatabeleEvent.sort.direction
    );
    this.cobrancaService
      .listarDebitos(this.filtrosAdicionados(), pagincao, ...status)
      .subscribe((cobrancaPage: CobrancaPage) => {
        console.log('Resultado:', cobrancaPage);
        this.cobrancaPage = cobrancaPage;
      });
  }

  openDetail(cobranca: Cobranca) {
    this.dialogRef = this.dialog.open(DetalheCobrancaModalComponent, {
      width: '60%',
      height: '80%',
      maxWidth: 'none',
      data: cobranca,
    });

    this.dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed result: ', result);
    });
  }

  enviarAvisoCobranca() {
    console.log(
      'Enviando aviso de cobrança para: ',
      this.cobrancasSelecionadas().selected
    );
  }
}
