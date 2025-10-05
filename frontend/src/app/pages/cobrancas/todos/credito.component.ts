import { FiltroCobranca, StatusCobrancaEnum } from "../cobranca";
import { Component, inject, OnInit, model, effect } from "@angular/core";
import { Credito, CreditoPage, FiltroCobrancaRequest } from "../cobranca";
import { CommonModule } from "@angular/common";
import { PainelComponent } from "../../../compartilhados/painel/painel.component";
import { CobrancaService } from "../cobranca.service";
import { PageEvent } from "@angular/material/paginator";
import { Sort } from "@angular/material/sort";
import { Observable } from "rxjs";
import { FiltroCobrancaComponent } from "../compartilhados/filtro-cobranca/filtro-cobranca.component";
import { DatatableCobrancaComponent } from "../compartilhados/datatable-cobranca/datatable-cobranca.component";
import { DataTableEvent } from "../../../compartilhados/datatable-event";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { environment } from "../../../../environments/environment";
import { Paginacao } from "../../../compartilhados/paginacao";
import { SelectionModel } from "@angular/cdk/collections";
import { filtroVazio } from "../filtros";

@Component({
  selector: "app-todos",
  imports: [
    CommonModule,
    PainelComponent,
    FiltroCobrancaComponent,
    DatatableCobrancaComponent,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: "./credito.component.html",
  styleUrl: "./credito.component.scss",
})
export class CreditoComponent implements OnInit {
  private readonly cobrancaService = inject(CobrancaService);

  filtroCobranca = model<FiltroCobranca>(filtroVazio);

  creditoPage: CreditoPage = {
    conteudo: [],
    total: 0,
    pagina: 0,
    // @ts-ignore
    tamanho: environment.tamanhoPagina,
  };

  constructor() {}

  ngOnInit() {}

  consultar() {
    let pageEvent: PageEvent = {
      length: 0,
      pageIndex: 0,
      pageSize: this.creditoPage.tamanho,
    };
    let sort: Sort = { active: "id", direction: "asc" };
    this.refresh({ pageEvent, sort });
  }

  refresh(datatabeleEvent: DataTableEvent) {
    let pagincao = Paginacao.with(
      datatabeleEvent.pageEvent.pageIndex,
      datatabeleEvent.pageEvent.pageSize,
      datatabeleEvent.sort.active,
      datatabeleEvent.sort.direction
    );
    this.cobrancaService
      .listarDebitos(this.filtroCobranca(), pagincao)
      .subscribe((cobrancaPage: CreditoPage) => {
        console.log("Resultado:", cobrancaPage);
        this.creditoPage = cobrancaPage;
      });
  }
}
