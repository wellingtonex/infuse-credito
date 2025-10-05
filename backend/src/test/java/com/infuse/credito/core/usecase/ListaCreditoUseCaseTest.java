package com.infuse.credito.core.usecase;

import com.infuse.credito.core.domain.Credito;
import com.infuse.credito.core.domain.CreditoLog;
import com.infuse.credito.core.domain.FiltroCredito;
import com.infuse.credito.core.domain.Paginacao;
import com.infuse.credito.core.gateway.CreditoGateway;
import com.infuse.credito.core.gateway.LogGateway;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.logging.Level;
import java.util.stream.IntStream;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ListaCreditoUseCaseTest {

    @InjectMocks
    ListaCreditoUseCase listaCreditoUseCase;

    @Mock
    CreditoGateway creditoGateway;

    @Mock
    LogGateway logGateway;

    @Captor
    ArgumentCaptor<FiltroCredito> filtroCreditoArgumentCaptor;

    @Captor
    ArgumentCaptor<CreditoLog> consultaCreditoLogArgumentCaptor;

    @Test
    @DisplayName("Deve consultar créditos seu numero com sucesso")
    void deveConsultarPorTodosCreditosPeloNumeroCreditoComSucesso() {

        FiltroCredito filtroCredito = FiltroCredito.withNumeroCredito("123456");

        List<Credito> creditos = IntStream.range(1, 11).mapToObj(i -> createCredito((long) i)).toList();


        when(creditoGateway.list(filtroCredito, "id", "asc", 0, 10))
                .thenReturn(new Paginacao<>(0, 10, 10, creditos));
        doNothing().when(logGateway).send(any(CreditoLog.class));

        Paginacao<Credito> resultado = listaCreditoUseCase.execute(filtroCredito, "id", "asc", 0, 10);

        assertEquals(10, resultado.tamanho());
        assertEquals(0, resultado.pagina());
        assertEquals(10, resultado.total());
        assertEquals(10, resultado.conteudo().size());
        assertEquals(1, resultado.conteudo().getFirst().getId().intValue());

        verify(creditoGateway, times(1))
                .list(filtroCreditoArgumentCaptor.capture(), eq("id"), eq("asc"), eq(0), eq(10));
        verify(logGateway, times(1)).send(consultaCreditoLogArgumentCaptor.capture());

        FiltroCredito capturadoFiltroCredito = filtroCreditoArgumentCaptor.getValue();
        assertEquals("123456", capturadoFiltroCredito.getNumeroCredito());
        assertNull(capturadoFiltroCredito.getNumeroNfse());

        CreditoLog creditoLogArgumentCaptorValue = consultaCreditoLogArgumentCaptor.getValue();
        assertEquals("Consulta de Credito por numeroCredito realizada com sucesso", creditoLogArgumentCaptorValue.getLog());
        assertEquals(Level.INFO.getName(), creditoLogArgumentCaptorValue.getLevel());
        assertNotNull(creditoLogArgumentCaptorValue.getCurrelationid());
        assertEquals(LocalDate.now().getDayOfMonth(), creditoLogArgumentCaptorValue.getDataHora().getDayOfMonth());
    }

    @Test
    @DisplayName("Deve consultar créditos seu numero NFSE com sucesso")
    void deveConsultarTodosCreditosPeloNumeroNfseCreditoComSucesso() {

        FiltroCredito filtroCredito = FiltroCredito.withNumeroNfse("456789");

        List<Credito> creditos = IntStream.range(1, 11).mapToObj(i -> createCredito((long) i)).toList();


        when(creditoGateway.list(filtroCredito, "id", "asc", 0, 10))
                .thenReturn(new Paginacao<>(0, 10, 10, creditos));
        doNothing().when(logGateway).send(any(CreditoLog.class));

        Paginacao<Credito> resultado = listaCreditoUseCase.execute(filtroCredito, "id", "asc", 0, 10);

        assertEquals(10, resultado.tamanho());
        assertEquals(0, resultado.pagina());
        assertEquals(10, resultado.total());
        assertEquals(10, resultado.conteudo().size());
        assertEquals(1, resultado.conteudo().getFirst().getId().intValue());

        verify(creditoGateway, times(1))
                .list(filtroCreditoArgumentCaptor.capture(), eq("id"), eq("asc"), eq(0), eq(10));
        verify(logGateway, times(1)).send(consultaCreditoLogArgumentCaptor.capture());

        FiltroCredito capturadoFiltroCredito = filtroCreditoArgumentCaptor.getValue();
        assertEquals("456789", capturadoFiltroCredito.getNumeroNfse());
        assertNull(capturadoFiltroCredito.getNumeroCredito());

        CreditoLog creditoLogArgumentCaptorValue = consultaCreditoLogArgumentCaptor.getValue();
        assertEquals("Consulta de Credito por numeroNfse realizada com sucesso", creditoLogArgumentCaptorValue.getLog());
        assertEquals(Level.INFO.getName(), creditoLogArgumentCaptorValue.getLevel());
        assertNotNull(creditoLogArgumentCaptorValue.getCurrelationid());
        assertEquals(LocalDate.now().getDayOfMonth(), creditoLogArgumentCaptorValue.getDataHora().getDayOfMonth());
    }

    private Credito createCredito(Long id) {
        return Credito.builder()
                .id(id)
                .numeroCredito(id.toString())
                .numeroNfse(id.toString())
                .dataConstituicao(LocalDate.now())
                .valorIssqn(new BigDecimal(id))
                .tipoCredito("ISSQN")
                .simplesNacional(true)
                .aliquota(new BigDecimal(id))
                .valorFaturado(new BigDecimal(id))
                .valorDeducao(new BigDecimal(id))
                .baseCalculo(new BigDecimal(id))
                .build();
    }
}