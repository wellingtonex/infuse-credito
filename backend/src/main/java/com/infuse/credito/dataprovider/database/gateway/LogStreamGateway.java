package com.infuse.credito.dataprovider.database.gateway;

import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.core.domain.CreditoLog;
import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.core.domain.Paginacao;
import com.infuse.credito.core.gateway.CreditoGateway;
import com.infuse.credito.core.gateway.LogGateway;
import com.infuse.credito.dataprovider.database.entity.CreditoEntity;
import com.infuse.credito.dataprovider.database.mapper.CreditoMapper;
import com.infuse.credito.dataprovider.database.repository.CreditoRepository;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.cloud.stream.function.StreamBridge;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.logging.Level;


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
