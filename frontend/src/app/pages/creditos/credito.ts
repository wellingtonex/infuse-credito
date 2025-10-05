export interface FiltroCreditoRequest {
  nome: string;
  label: string;
  valor: any;
}

export interface FiltroCredito {
  nome: string;
  label: string;
  valor: string;
  mascara: string;
  placeholder: string;
}

export interface CreditoPage {
  pagina: number;
  tamanho: number;
  total: number;
  conteudo: Credito[];
}

export interface Credito {
  id: number;
  numeroCredito: string;
  numeroNfse: string;
  dataConstituicao: Date;
  valorIssqn: number;
  tipoCredito: string;
  simplesNacional: boolean;
  aliquota: number;
  valorFaturado: number;
  valorDeducao: number;
  veicbaseCalculoulo: number;
}
