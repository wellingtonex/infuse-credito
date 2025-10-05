package com.infuse.credito.core.gateway;

import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.core.domain.CreditoLog;
import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.core.domain.Paginacao;

public interface LogGateway {

    void send(CreditoLog log);
}
