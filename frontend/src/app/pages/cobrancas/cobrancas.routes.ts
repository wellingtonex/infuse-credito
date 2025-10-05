import { AvisoCobrancaComponent } from "../aviso-cobranca/aviso-cobranca.component";
import { CobrancaAdminstrativaComponent } from "./cobranca-adminstrativa/cobranca-adminstrativa.component";
import { NotificadoComponent } from "./notificado/notificado.component";
import { CreditoComponent } from "./todos/credito.component";
import { Routes } from "@angular/router";

export const COBRANCAS_ROUTES: Routes = [
  {
    path: "todos",
    component: CreditoComponent,
    data: { title: "Todos", breadcrumb: "Todos" },
  },
  {
    path: "cobranca-adminstrativa",
    component: CobrancaAdminstrativaComponent,
    data: {
      title: "Cobrança Adminstrativa",
      breadcrumb: "Cobrança Adminstrativa",
    },
  },
  {
    path: "aviso-cobranca",
    component: AvisoCobrancaComponent,
    data: { title: "Aviso de Cobrança", breadcrumb: "Aviso de Cobrança" },
  },
  {
    path: "notificado",
    component: NotificadoComponent,
    data: { title: "Notificado", breadcrumb: "Notificado" },
  },
  {
    path: "",
    pathMatch: "full",
    redirectTo: "todos",
  },
];
