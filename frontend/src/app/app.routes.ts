import { Routes } from "@angular/router";
import { CreditoConstituidoComponent } from "./pages/creditos/constituidos/credito-constituido.component";

export const routes: Routes = [
  {
    path: "creditos-constituidos",
    pathMatch: "full",
    component: CreditoConstituidoComponent,
    data: {
      title: "Creditos constituídos",
      breadcrumb: "Creditos constituídos",
    },
  },
  {
    path: "",
    pathMatch: "full",
    redirectTo: "creditos-constituidos",
  },
];
