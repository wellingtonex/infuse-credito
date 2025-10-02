package com.infuse.credito.entrypoint.api.mapper;

import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.entrypoint.api.payload.output.CreditoOutput;
import org.mapstruct.Mapper;

@Mapper
public interface CreditoOutputMapper {

    CreditoOutput toOutput(Credito creditoDomain);
}
