package com.infuse.credito.core.utils;

import lombok.experimental.UtilityClass;

@UtilityClass
public class CpfCnpjUtils {

    public static String formatarCpfOuCnpj(String cpfCnpj) {
        if (cpfCnpj == null) return "";
        cpfCnpj = cpfCnpj.replaceAll("\\D", "");
        if (cpfCnpj.length() == 11) {
            return cpfCnpj.replaceFirst("(\\d{3})(\\d{3})(\\d{3})(\\d{2})", "$1.$2.$3-$4");
        } else if (cpfCnpj.length() == 14) {
            return cpfCnpj.replaceFirst("(\\d{2})(\\d{3})(\\d{3})(\\d{4})(\\d{2})", "$1.$2.$3/$4-$5");
        } else {
            return cpfCnpj;
        }
    }
}
