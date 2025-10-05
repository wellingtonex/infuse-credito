import { CommonModule } from "@angular/common";
import { Component, computed, effect, model, output } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatListModule } from "@angular/material/list";
import { MatSelectModule } from "@angular/material/select";
import { NgxMaskDirective } from "ngx-mask";
import { FiltroCredito } from "../../credito";
import { filtroVazio, todosFiltros } from "../../filtros";

@Component({
  selector: "app-filtro-credito",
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
  ],
  templateUrl: "./filtro-credito.component.html",
})
export class FiltroCreditoComponent {
  filtroSelecionado = model<FiltroCredito>(filtroVazio);
  consulta = output<FiltroCredito>();

  todosFiltrosPossiveis = todosFiltros;
  nomeFiltroSelecionado = model<string>("");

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
      this.consulta.emit(this.filtroSelecionado());
    }
  }
}
