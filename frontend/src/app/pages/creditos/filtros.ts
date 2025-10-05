import { FiltroCredito } from "./credito";

export const filtroVazio = {
  nome: "",
  label: "",
  valor: "",
  mascara: "",
  placeholder: "Busca",
};

export const todosFiltros: FiltroCredito[] = [
  {
    nome: "numeroNfse",
    label: "Número NFSE",
    valor: "",
    mascara: "",
    placeholder: "Informe o número NFSE",
  },
  {
    nome: "numeroCredito",
    label: "Número Credito",
    valor: "",
    mascara: "",
    placeholder: "Informe o número do credito",
  },
];
