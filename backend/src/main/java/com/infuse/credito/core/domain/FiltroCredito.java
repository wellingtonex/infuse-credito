package com.infuse.credito.core.domain;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@Builder
@NoArgsConstructor
public class FiltroCredito {
    private String numeroNfse;
    private String numeroCredito;


    public static FiltroCredito withNumeroNfse(String numeroNfse) {
        return FiltroCredito.builder().numeroNfse(numeroNfse).build();
    }

    public static FiltroCredito withNumeroCredito(String numeroCredito) {
        return FiltroCredito.builder().numeroCredito(numeroCredito).build();
    }
}
