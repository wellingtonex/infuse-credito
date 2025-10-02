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
  dataInicioPrescricao?: Date;
  dataFinalPrescricao?: Date;
}

export interface CobrancaPage {
  pagina: number;
  tamanho: number;
  total: number;
  conteudo: Cobranca[];
}

export interface Cobranca {
  id: number;
  dataHoraCriacao: Date;
  dataHoraAlteracao: Date;
  usuarioCriacao: string;
  usuarioAlteracao: string;
  situacao: string;
  status: StatusCobranca;
  processo: Processo;
  veiculo: Veiculo;
  debito: Debito;
}

export interface Debito {
  id: number;
  origem: string;
  descricao: string;
  valorGerado: number;
  juros: number;
  multa: number;
  desconto: number;
  valorPago: number;
  dataVencimento: Date;
  dataPrescricao: Date;
}

export interface Processo {
  id: number;
  numeroProcessoCobrancaDetran: string;
  processoSei: string;
  numeroLoteLeilao: string;
  processoJudicial: string;
  orgaoGerador: string;
  situacaoAtual: string;
  tipoPasta: string;
  pasta: string;
  dataHoraCriacao: Date;
  dataHoraAlteracao: Date;
}

export interface StatusCobranca {
  nome: StatusCobrancaEnum;
  label: string;
}

export interface Veiculo {
  id: number;
  contribuinte: Contribuinte;
  placa: string;
  chassi: string;
  renavam: string;
  marca: string;
  modelo: string;
  anoFabricacao: number;
  anoModelo: number;
}

export interface Contribuinte {
  id: number;
  nome: string;
  dataNascimento: Date;
  cpfCnpj: string;
  tipoPessoa: string;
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

export enum CobrancaActionsEnum {
  ACOES_DISPONIVEIS = 'Ações disponiveis',
  BAIXAR_RELATORIO_DEBITOS = 'Baixar relatório de débitos',
  ENVIAR_AVISO_COBRANCA = 'Enviar aviso de cobrança',
  INSCREVER_DIVIDA_ATIVA = 'Inscrever em dívida ativa',
}
