package com.infuse.credito.entrypoint.api.mapper;

import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.entrypoint.api.payload.input.FiltroCreditoInput;
import org.mapstruct.Mapper;

@Mapper
public interface FitroCobrancaMapper {

    FiltroCredito toDomain(FiltroCreditoInput filtroCreditoInput);
}
