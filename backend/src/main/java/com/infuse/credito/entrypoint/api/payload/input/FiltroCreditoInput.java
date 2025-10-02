package com.infuse.credito.entrypoint.api.payload.input;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class FiltroCreditoInput {
    private String numeroNfse;
    private String numeroCredito;
}
