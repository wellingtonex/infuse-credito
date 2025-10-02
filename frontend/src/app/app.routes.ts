import { ReceitasComponent } from './pages/receitas/receitas.component';
import { ParametrizacoesComponent } from './pages/parametrizacoes/parametrizacoes.component';
import { Routes } from '@angular/router';
import { NotificacoesComponent } from './pages/notificacoes/notificacoes.component';

export const routes: Routes = [
  {
    path: 'notificacoes',
    pathMatch: 'full',
    component: NotificacoesComponent,
    data: { title: 'Notificações', breadcrumb: 'Notificações' },
  },
  {
    path: 'parametrizacoes',
    pathMatch: 'full',
    component: ParametrizacoesComponent,
    data: { title: 'Parametrizações', breadcrumb: 'Parametrizações' },
  },
  {
    path: 'receitas',
    pathMatch: 'full',
    component: ReceitasComponent,
    data: { title: 'Receitas', breadcrumb: 'Receitas' },
  },
  {
    path: 'cobrancas',
    loadChildren: () =>
      import('./pages/cobrancas/cobrancas.routes').then(
        (m) => m.COBRANCAS_ROUTES
      ),
    data: { title: 'Cobranças', breadcrumb: 'Cobranças' },
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'cobrancas',
  },
];
