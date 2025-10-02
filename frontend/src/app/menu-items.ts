import { Type } from '@angular/core';

export type MenuItem = {
  icon?: string;
  svgIcon?: string;
  label: string;
  route?: string;
  subItems?: MenuItem[];
  component?: Type<unknown>;
};

export const menuItems: MenuItem[] = [
  {
    svgIcon: 'notificacoes',
    label: 'Notificações',
    route: 'notificacoes',
  },
  {
    svgIcon: 'cobranca-detail',
    label: 'Parametrizações',
    route: 'parametrizacoes',
  },
  {
    svgIcon: 'receitas',
    label: 'Receitas',
    route: 'receitas',
  },
  {
    svgIcon: 'cobranca',
    label: 'Cobrança',
    route: 'cobrancas',
    subItems: [
      {
        icon: '',
        label: 'Todos',
        route: 'todos',
      },
      {
        icon: '',
        label: 'Cobrança adminstrativa',
        route: 'cobranca-adminstrativa',
      },
      {
        icon: '',
        label: 'Aviso de cobrança',
        route: 'aviso-cobranca',
      },
      {
        icon: '',
        label: 'Notificado',
        route: 'notificado',
      },
      {
        icon: '',
        label: 'Inscrito em dívida ativa',
        route: 'inscrito-divida-ativa',
      },
      {
        icon: '',
        label: 'Parcelado',
        route: 'parcelado',
      },
      {
        icon: '',
        label: 'Protestado',
        route: 'protestado',
      },
      {
        icon: '',
        label: 'Executado',
        route: 'executado',
      },
      {
        icon: '',
        label: 'Quitado',
        route: 'quitado',
      },
      {
        icon: '',
        label: 'Prescrito',
        route: 'prescrito',
      },
      {
        icon: '',
        label: 'Suspenso',
        route: 'suspenso',
      },
      {
        icon: '',
        label: 'Em abstenção',
        route: 'em-abstencao',
      },
      {
        icon: '',
        label: 'Excluído',
        route: 'excluido',
      },
      {
        icon: '',
        label: 'Baixa manual',
        route: 'baixa-manual',
      },
      {
        icon: '',
        label: 'Cancelado',
        route: 'cancelado',
      },
    ],
  },
];
