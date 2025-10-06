package com.infuse.credito.dataprovider.database.gateway;

import com.infuse.credito.core.domain.CreditoLog;
import com.infuse.credito.core.gateway.LogGateway;
import lombok.RequiredArgsConstructor;
import org.springframework.cloud.stream.function.StreamBridge;
import org.springframework.stereotype.Component;


@RequiredArgsConstructor
@Component
public class LogStreamGateway implements LogGateway {

    private final StreamBridge streamBridge;

    public void send(CreditoLog log) {
        if(!streamBridge.send("produceMessage-out-0", log)) {
            throw new RuntimeException("Erro ao enviar mensagem de log para o stream");
        }
    }
}
