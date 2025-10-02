import { FiltroCobranca } from './cobranca';

export const filtroVazio = {
  nome: '',
  label: 'Categoria de busca',
  valor: '',
  mascara: '',
  placeholder: 'Busca',
};

export const todosFiltros: FiltroCobranca[] = [
  {
    nome: 'cpfCnpj',
    label: 'CPF/CNPJ',
    valor: '',
    mascara: '000.000.000-00||00.000.000/0000-00',
    placeholder: 'Digite o CPF/CNPJ',
  },
  {
    nome: 'placa',
    label: 'Placa do veículo',
    valor: '',
    mascara: '',
    placeholder: 'Digite a placa do veículo',
  },
  {
    nome: 'numeroLeilao',
    label: 'Número do leilão',
    valor: '',
    mascara: '',
    placeholder: 'Digite o número do leilão',
  },
  {
    nome: 'numeroProcessoCobrancaDetran',
    label: 'Número do processo',
    valor: '',
    mascara: '',
    placeholder: 'Digite o número do processo',
  },
  {
    nome: 'numeroProcessoSEI',
    label: 'Processo SEI',
    valor: '',
    mascara: '',
    placeholder: 'Digite o número do processo SEI',
  },
  {
    nome: 'renavam',
    label: 'Renavam',
    valor: '',
    mascara: '',
    placeholder: 'Digite o renavam',
  },
  {
    nome: 'certidaoDividaAtiva',
    label: 'Certidão de Dívida Ativa (CDA)',
    valor: '',
    mascara: '',
    placeholder: 'Digite o CDA',
  },
  {
    nome: 'chassi',
    label: 'Chassi do veículo',
    valor: '',
    mascara: '',
    placeholder: 'Digite o chassi do veículo',
  },
  {
    nome: 'naturezaDebito',
    label: 'Natureza do débito',
    valor: '',
    mascara: '',
    placeholder: 'Digite a natureza do débito',
  },
  {
    nome: 'prescricaoDebito',
    label: 'Prescrição do débito',
    valor: '',
    mascara: '',
    placeholder: '',
  },
];
