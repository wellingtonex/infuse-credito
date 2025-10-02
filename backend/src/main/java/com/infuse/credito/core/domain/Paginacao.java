package com.infuse.credito.core.domain;

import java.util.List;
import java.util.function.Function;

public record Paginacao<T>(
        int pagina,
        int tamanho,
        long total,
        List<T> conteudo
) {

    public <R> Paginacao<R> map(final Function<T, R> mapper) {
        final List<R> aNewList = this.conteudo.stream()
                .map(mapper)
                .toList();

        return new Paginacao<>(pagina(), tamanho(), total(), aNewList);
    }
}
