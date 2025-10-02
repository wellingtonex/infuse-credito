package com.infuse.credito.core.usecase;

import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.core.domain.Paginacao;
import com.infuse.credito.core.gateway.CreditoGateway;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service
public class ListaCreditoUseCase {

    private final CreditoGateway creditoGateway;

    public Paginacao<Credito> execute(final FiltroCredito filtro, final String ordeandoPor, final String direcaoOrdem, int pagina, int tamanho) {
        return  creditoGateway.list(filtro, ordeandoPor, direcaoOrdem,  pagina, tamanho);
    }
}
