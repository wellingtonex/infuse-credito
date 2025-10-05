import {
  CommonModule,
  CurrencyPipe,
  DatePipe,
  KeyValuePipe,
} from "@angular/common";
import { Component, computed, input, model, output } from "@angular/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatPaginatorModule, PageEvent } from "@angular/material/paginator";
import { MatSortModule, Sort } from "@angular/material/sort";
import { MatTableModule } from "@angular/material/table";
import { MatIconModule } from "@angular/material/icon";
import {
  MatCheckboxChange,
  MatCheckboxModule,
} from "@angular/material/checkbox";
import { CpfCnpjPipe } from "../../../../compartilhados/cpf-cnpj.pipe";
import { StatusCobrancaDirective } from "../status-cobranca.directive";
import { Credito, CreditoPage } from "../../cobranca";
import { DataTableEvent } from "../../../../compartilhados/datatable-event";
import { SelectionModel } from "@angular/cdk/collections";
import { MatSelectModule } from "@angular/material/select";

const COLUMN_SELECT = "select";
@Component({
  selector: "app-datatable-cobranca",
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
    MatSelectModule,
  ],
  templateUrl: "./datatable-cobranca.component.html",
  styleUrl: "./datatable-cobranca.component.scss",
})
export class DatatableCobrancaComponent {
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
