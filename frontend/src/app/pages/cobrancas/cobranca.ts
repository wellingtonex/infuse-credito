export interface FiltroCobrancaRequest {
  nome: string;
  label: string;
  valor: any;
}

export interface FiltroCobranca {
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

export interface StatusCobranca {
  nome: StatusCobrancaEnum;
  label: string;
}

export enum StatusCobrancaEnum {
  COBRANCA_ADMINISTRATIVA,
  AVISO_COBRANCA,
  NOTIFICADO,
  INSCRITO_DIVIDA_ATIVA,
  PARCELADO,
  PRIMEIRO_REPARCELAMENTO,
  SEGUNDO_REPARCELAMENTO,
  PROTESTADO,
  EXECUTADO,
  QUITADO,
  PRESCRITO,
  SUSPENSO,
  ABSTENCAO,
  EXCLUIDO,
  BAIXA_MANUAL,
  CANCELADO,
}
