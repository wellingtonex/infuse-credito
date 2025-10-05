package com.infuse.credito.entrypoint.api.controller;

import com.infuse.credito.core.domain.Paginacao;
import com.infuse.credito.entrypoint.api.payload.input.FiltroCreditoInput;
import com.infuse.credito.entrypoint.api.payload.output.CreditoOutput;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@Tag(name = "creditos", description = "serviços relacionados créditos constituídos")
@RequestMapping("/v1/creditos")
public interface CreditoController {

    @GetMapping("/{numeroNfse}")
    Paginacao<CreditoOutput> consultaPorNumeroNfse(
            @PathVariable("numeroNfse") final String numeroNfse,
            @RequestParam(defaultValue = "id") final String ordenadoPor,
            @RequestParam(defaultValue = "asc") final String direcaoOrdem,
            @RequestParam(defaultValue = "0") final int pagina,
            @RequestParam(defaultValue = "10") final int tamanho);

    @GetMapping("/creditos/{numeroCredito}")
    Paginacao<CreditoOutput> consultaPorNumeroCredito(
            @PathVariable("numeroCredito") final String numeroCredito,
            @RequestParam(defaultValue = "id") final String ordenadoPor,
            @RequestParam(defaultValue = "asc") final String direcaoOrdem,
            @RequestParam(defaultValue = "0") final int pagina,
            @RequestParam(defaultValue = "10") final int tamanho);
}
