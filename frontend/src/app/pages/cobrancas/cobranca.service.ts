import { Paginacao } from "../../compartilhados/paginacao";
import { Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { HttpClient, HttpParams } from "@angular/common/http";
import {
  CreditoPage,
  FiltroCobrancaRequest,
  StatusCobrancaEnum,
} from "./cobranca";
import { Observable, throwError } from "rxjs";
import moment from "moment";

@Injectable({
  providedIn: "root",
})
export class CobrancaService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  listarDebitos(
    filtro: FiltroCobrancaRequest,
    paginacao: Paginacao
  ): Observable<CreditoPage> {
    let params = new HttpParams()
      .set("pagina", paginacao.pagina)
      .set("tamanho", paginacao.tamanho)
      .set("ordenadoPor", paginacao.ordenadoPor)
      .set("direcaoOrdem", paginacao.direcaoOrdem);

    if (filtro) {
      if (
        filtro.valor !== null &&
        filtro.valor !== undefined &&
        filtro.valor !== ""
      ) {
        if (filtro.nome === "numeroNfse") {
          return this.http.get<CreditoPage>(
            `${this.apiUrl}/api/v1/creditos/${filtro.valor}`,
            {
              params,
            }
          );
        } else if (filtro.nome === "numeroCredito") {
          return this.http.get<CreditoPage>(
            `${this.apiUrl}/api/v1/creditos/creditos/${filtro.valor}`,
            {
              params,
            }
          );
        } else {
          return throwError(
            () =>
              new Error(
                "Erro ao consultar creditos constituídos. Nenhum parametro informado"
              )
          );
        }
      }
    }
    return throwError(
      () =>
        new Error(
          "Erro ao consultar creditos constituídos. Nenhum parametro informado"
        )
    );
  }
}
