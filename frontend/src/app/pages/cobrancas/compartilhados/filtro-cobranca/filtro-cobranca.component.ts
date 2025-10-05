import { CommonModule, DatePipe } from "@angular/common";
import {
  Component,
  computed,
  effect,
  model,
  output,
  signal,
  viewChild,
} from "@angular/core";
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
import { FiltroCobranca, FiltroCobrancaRequest } from "../../cobranca";
import { filtroVazio, todosFiltros } from "../../filtros";

@Component({
  selector: "app-filtro-cobranca",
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
  templateUrl: "./filtro-cobranca.component.html",
  styleUrl: "./filtro-cobranca.component.scss",
})
export class FiltroCobrancaComponent {
  filtroSelecionado = model<FiltroCobranca>(filtroVazio);
  consulta = output<FiltroCobranca>();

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
