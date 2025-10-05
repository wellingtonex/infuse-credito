import { FiltroCredito } from "../credito";
import { Component, inject, OnInit, model } from "@angular/core";
import { CreditoPage } from "../credito";
import { CommonModule } from "@angular/common";
import { PainelComponent } from "../../../compartilhados/painel/painel.component";
import { CreditoService } from "../credito.service";
import { PageEvent } from "@angular/material/paginator";
import { Sort } from "@angular/material/sort";
import { FiltroCreditoComponent } from "../compartilhados/filtro-credito/filtro-credito.component";
import { DatatableCreditoComponent } from "../compartilhados/datatable-credito/datatable-credito.component";
import { DataTableEvent } from "../../../compartilhados/datatable-event";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { environment } from "../../../../environments/environment";
import { Paginacao } from "../../../compartilhados/paginacao";
import { filtroVazio } from "../filtros";

@Component({
  selector: "app-credito-constituidos",
  imports: [
    CommonModule,
    PainelComponent,
    FiltroCreditoComponent,
    DatatableCreditoComponent,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: "./credito-constituido.component.html",
  styleUrl: "./credito-constituido.component.scss",
})
export class CreditoConstituidoComponent implements OnInit {
  private readonly creditoService = inject(CreditoService);

  filtroCredito = model<FiltroCredito>(filtroVazio);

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
    this.creditoService
      .listarDebitos(this.filtroCredito(), pagincao)
      .subscribe((creditoPage: CreditoPage) => {
        console.log("Resultado:", creditoPage);
        this.creditoPage = creditoPage;
      });
  }
}
