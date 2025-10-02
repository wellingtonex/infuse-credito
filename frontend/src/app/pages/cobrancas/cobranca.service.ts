import { Paginacao } from '../../compartilhados/paginacao';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import {
  CobrancaPage,
  FiltroCobrancaRequest,
  StatusCobrancaEnum,
} from './cobranca';
import { Observable } from 'rxjs';
import moment from 'moment';

@Injectable({
  providedIn: 'root',
})
export class CobrancaService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  listarDebitos(
    filtros: FiltroCobrancaRequest[],
    paginacao: Paginacao,
    ...status: StatusCobrancaEnum[]
  ): Observable<CobrancaPage> {
    let params = new HttpParams()
      .set('pagina', paginacao.pagina)
      .set('tamanho', paginacao.tamanho)
      .set('ordenadoPor', paginacao.ordenadoPor)
      .set('direcaoOrdem', paginacao.direcaoOrdem);

    if (status) {
      const statusNomes = status.map((s) => StatusCobrancaEnum[s]);
      params = params.set('status', statusNomes.join(','));
    }

    if (filtros && filtros.length > 0) {
      filtros.forEach((filtro) => {
        if (
          filtro.valor !== null &&
          filtro.valor !== undefined &&
          filtro.valor !== ''
        ) {
          if (
            filtro.nome === 'dataInicioPrescricao' ||
            filtro.nome == 'dataFimPrescricao'
          ) {
            params = params.set(
              filtro.nome,
              moment(filtro.valor).format('YYYY-MM-DD')
            );
          } else {
            params = params.set(filtro.nome, filtro.valor);
          }
        }
      });
    }

    return this.http.get<CobrancaPage>(`${this.apiUrl}/v1/cobrancas`, {
      params,
    });
  }
}
