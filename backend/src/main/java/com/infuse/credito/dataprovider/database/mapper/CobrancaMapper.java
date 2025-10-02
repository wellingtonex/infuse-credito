package com.infuse.credito.dataprovider.database.mapper;

import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.dataprovider.database.entity.CreditoEntity;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper
public interface CobrancaMapper {

    Credito toDomain(CreditoEntity entity);

    List<Credito> toDomain(List<CreditoEntity> entities);
}