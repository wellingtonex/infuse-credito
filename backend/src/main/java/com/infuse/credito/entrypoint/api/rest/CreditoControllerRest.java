package com.infuse.credito.entrypoint.api.rest;

import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.core.domain.Paginacao;
import com.infuse.credito.core.usecase.ListaCreditoUseCase;
import com.infuse.credito.entrypoint.api.controller.CreditoController;
import com.infuse.credito.entrypoint.api.mapper.CreditoOutputMapper;
import com.infuse.credito.entrypoint.api.mapper.FitroCobrancaMapper;
import com.infuse.credito.entrypoint.api.payload.input.FiltroCreditoInput;
import com.infuse.credito.entrypoint.api.payload.output.CreditoOutput;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.RestController;

@RequiredArgsConstructor
@RestController
public class CreditoControllerRest implements CreditoController {

    private final ListaCreditoUseCase listaCreditoUseCase;
    private final FitroCobrancaMapper filtroCobrancaMapper;
    private final CreditoOutputMapper creditoOutputMapper;

    @Override
    public Paginacao<CreditoOutput> listar(final FiltroCreditoInput filtro, final String ordenadoPor, final String direcaoOrdem, int pagina, int tamanho) {
        FiltroCredito domain = filtroCobrancaMapper.toDomain(filtro);
        return listaCreditoUseCase.execute(domain, ordenadoPor, direcaoOrdem, pagina, tamanho).map(creditoOutputMapper::toOutput);

    }

    @Override
    public Paginacao<CreditoOutput> consultaPorNumeroNfse(String numeroNfse, String ordenadoPor, String direcaoOrdem, int pagina, int tamanho) {
        FiltroCredito domain = FiltroCredito.
        return listaCreditoUseCase.execute(domain, ordenadoPor, direcaoOrdem, pagina, tamanho).map(creditoOutputMapper::toOutput);
    }

    @Override
    public Paginacao<CreditoOutput> consultaPorNumeroCredito(String numeroCredito, String ordenadoPor, String direcaoOrdem, int pagina, int tamanho) {
        return null;
    }
}
