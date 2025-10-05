package com.infuse.credito.core.usecase;

import com.infuse.credito.core.domain.CreditoLog;
import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.core.domain.Paginacao;
import com.infuse.credito.core.gateway.CreditoGateway;
import com.infuse.credito.core.gateway.LogGateway;
import lombok.RequiredArgsConstructor;
import org.springframework.cloud.stream.function.StreamBridge;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.logging.Level;


@RequiredArgsConstructor
@Service
public class ListaCreditoUseCase {

    private final CreditoGateway creditoGateway;
    private final LogGateway logGateway;


    public Paginacao<Credito> execute(final FiltroCredito filtro, final String ordeandoPor, final String direcaoOrdem, int pagina, int tamanho) {
        Paginacao<Credito> paginaCredito = creditoGateway.list(filtro, ordeandoPor, direcaoOrdem, pagina, tamanho);
        String logMessage = "Consulta de Credito por %s realizada com sucesso".formatted(StringUtils.hasText(filtro.getNumeroCredito()) ? "numeroCredito" : "numeroNfse");
        CreditoLog log = CreditoLog.builder().level(Level.INFO.getName())
                .dataHora(LocalDateTime.now())
                .currelationid(UUID.randomUUID())
                .log(logMessage)
                .build();
        logGateway.send(log);
        return paginaCredito;
    }
}
