package com.infuse.credito.entrypoint.api.controller;

import com.infuse.credito.entrypoint.api.payload.input.FiltroCreditoInput;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

@Tag(name = "Relatorios de Cobrança", description = "serviços responsaveis pela geração de relatorios de cabrança")
@RequestMapping("/v1/cobrancas/relatorios")
public interface RelatorioCobrancaController {

    @GetMapping("/detalhamento-por-filtro")
    ResponseEntity<byte[]> listar(
            @Valid @ModelAttribute final FiltroCreditoInput filtro,
            @RequestParam(defaultValue = "id") final String ordenadoPor,
            @RequestParam(defaultValue = "asc") final String direcaoOrdem);

    @GetMapping("/detalhamento-por-ids")
    ResponseEntity<byte[]> listar(@RequestParam final List<Long> ids);
}
