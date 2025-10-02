package com.infuse.credito.dataprovider.database.gateway;

import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.core.domain.Paginacao;
import com.infuse.credito.core.gateway.CreditoGateway;
import com.infuse.credito.dataprovider.database.entity.CreditoEntity;
import com.infuse.credito.dataprovider.database.mapper.CobrancaMapper;
import com.infuse.credito.dataprovider.database.repository.CreditoRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;


@Component
public class CreditoDBGateway implements CreditoGateway {

    private final CreditoRepository repository;
    private final CobrancaMapper cobrancaMapper;

    public CreditoDBGateway(CreditoRepository repository, CobrancaMapper cobrancaMapper) {
        this.repository = repository;
        this.cobrancaMapper = cobrancaMapper;
    }

    @Override
    public Paginacao<Credito> list(final FiltroCredito filtro, final String ordeandoPor, final String direcaoOrdem, final int pagina, final int tamanho) {
        Sort.Direction direction = Sort.Direction.fromString(direcaoOrdem);
        Pageable pageable = PageRequest.of(pagina, tamanho, Sort.by(direction, ordeandoPor));
        Page<CreditoEntity> pages = repository.findAll(getSepecification(filtro), pageable);
        return new Paginacao<>(
                pages.getNumber(),
                pages.getSize(),
                pages.getTotalElements(),
                pages.map(cobrancaMapper::toDomain).toList()
        );
    }

    private Specification<CreditoEntity> getSepecification(final FiltroCredito filtro) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (StringUtils.hasText(filtro.getNumeroNfse())) {
                predicates.add(cb.equal(root.get("numeroNfse"),  filtro.getNumeroNfse()));
            }

            if (StringUtils.hasText(filtro.getNumeroCredito())) {
                predicates.add(cb.equal(root.get("numeroCredito"), filtro.getNumeroCredito()));
            }

            return predicates.isEmpty()
                    ? cb.conjunction()
                    : cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
