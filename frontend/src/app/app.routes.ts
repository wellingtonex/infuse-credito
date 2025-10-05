import { Routes } from "@angular/router";
import { CreditoComponent } from "./pages/cobrancas/todos/credito.component";

export const routes: Routes = [
  {
    path: "creditos-constituidos",
    pathMatch: "full",
    component: CreditoComponent,
    data: {
      title: "Creditos constituídos",
      breadcrumb: "Creditos constituídos",
    },
  },
  {
    path: "",
    pathMatch: "full",
    redirectTo: "cobrcreditos-constituidos",
  },
];
