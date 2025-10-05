import { CommonModule, CurrencyPipe, DatePipe } from "@angular/common";
import { Component, computed, input, output } from "@angular/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatPaginatorModule, PageEvent } from "@angular/material/paginator";
import { MatSortModule, Sort } from "@angular/material/sort";
import { MatTableModule } from "@angular/material/table";
import { MatIconModule } from "@angular/material/icon";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { BoleanPipe } from "../../../../compartilhados/bolean.pipe";

import { CreditoPage } from "../../credito";
import { DataTableEvent } from "../../../../compartilhados/datatable-event";
import { MatSelectModule } from "@angular/material/select";

@Component({
  selector: "app-datatable-credito",
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatDatepickerModule,
    MatSortModule,
    DatePipe,
    CurrencyPipe,
    BoleanPipe,
    MatIconModule,
    MatCheckboxModule,
    MatSelectModule,
  ],
  templateUrl: "./datatable-credito.component.html",
  styleUrl: "./datatable-credito.component.scss",
})
export class DatatableCreditoComponent {
  creditoPage = input.required<CreditoPage>();
  refresh = output<DataTableEvent>();

  colums = [
    "numeroCredito",
    "numeroNfse",
    "dataConstituicao",
    "valorIssqn",
    "tipoCredito",
    "simplesNacional",
    "aliquota",
    "valorFaturado",
    "valorDeducao",
  ];

  readonly displayedColumns = computed(() => {
    return this.colums;
  });

  onRefresh(
    pageEvent: PageEvent = { length: 0, pageIndex: 0, pageSize: 5 },
    sort: Sort = { active: "", direction: "" }
  ) {
    this.refresh.emit({ pageEvent, sort });
  }

  onSortChange(sort: Sort) {
    const pageEvent: PageEvent = {
      length: 0,
      pageIndex: 0,
      pageSize: this.creditoPage().tamanho,
    };
    this.onRefresh(pageEvent, sort);
  }
}
