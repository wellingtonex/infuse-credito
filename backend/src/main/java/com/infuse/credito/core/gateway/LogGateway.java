package com.infuse.credito.core.gateway;

import com.infuse.credito.core.domain.CreditoLog;

public interface LogGateway {

    void send(CreditoLog log);
}
