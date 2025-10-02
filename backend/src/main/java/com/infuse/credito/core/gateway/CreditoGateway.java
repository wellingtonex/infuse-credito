package com.infuse.credito.core.gateway;

import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.core.domain.Paginacao;

public interface CreditoGateway {

    Paginacao<Credito> list(final FiltroCredito filtro, final String ordeandoPor, final String direcaoOrdem, final int pagina, final int tamanho);
}
