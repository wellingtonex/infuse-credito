package com.infuse.credito.core.domain;

import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@RequiredArgsConstructor
@Getter
public enum StatusCobrancaEnum {
    COBRANCA_ADMINISTRATIVA("Cobrança admin"),
    AVISO_COBRANCA("Aviso de cobrança"),
    NOTIFICADO("Notificado"),
    INSCRITO_DIVIDA_ATIVA("Dívida ativa"),
    PARCELADO("Parcelado"),
    PRIMEIRO_REPARCELAMENTO("1° Reparcelamento"),
    SEGUNDO_REPARCELAMENTO("2° Reparcelamento"),
    PROTESTADO("Protestado"),
    EXECUTADO("Executado"),
    QUITADO("Quitado"),
    PRESCRITO("Prescrito"),
    SUSPENSO("Suspenso"),
    ABSTENCAO("Em abstenção"),
    EXCLUIDO("Excluído"),
    BAIXA_MANUAL("Baixa manual"),
    CANCELADO("Cancelado");

    private final String label;


    @JsonValue
    public Map<String, Object> toJson() {
        Map<String, Object> map = new HashMap<>();
        map.put("nome", this.name());
        map.put("label", this.getLabel());
        return map;
    }
}
