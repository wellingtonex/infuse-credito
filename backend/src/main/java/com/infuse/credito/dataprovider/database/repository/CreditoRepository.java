package com.infuse.credito.dataprovider.database.repository;

import com.infuse.credito.dataprovider.database.entity.CreditoEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface CreditoRepository extends JpaRepository<CreditoEntity, Long>, JpaSpecificationExecutor<CreditoEntity> {
}
