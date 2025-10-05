package com.infuse.credito.core.domain;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@Builder
public class CreditoLog {
    private UUID currelationid;
    private String log;
    private String level;
    private LocalDateTime dataHora;
}