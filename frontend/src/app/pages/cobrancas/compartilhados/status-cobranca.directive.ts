import {
  afterRender,
  Directive,
  ElementRef,
  input,
  Renderer2,
} from '@angular/core';
import { StatusCobrancaEnum } from '../cobranca';

@Directive({
  selector: '[appStatusCobranca]',
})
export class StatusCobrancaDirective {
  appStatusCobranca = input.required<string>();

  constructor(elemento: ElementRef<HTMLElement>, renderer: Renderer2) {
    afterRender(() => {
      const statusEnum =
        StatusCobrancaEnum[
          this.appStatusCobranca() as keyof typeof StatusCobrancaEnum
        ];
      switch (statusEnum) {
        case StatusCobrancaEnum.COBRANCA_ADMINISTRATIVA:
          elemento.nativeElement.style.backgroundColor =
            'var(--cobranca-administrativa)';
          break;
        case StatusCobrancaEnum.AVISO_COBRANCA:
          elemento.nativeElement.style.backgroundColor =
            'var(--aviso-cobranca)';
          break;
        case StatusCobrancaEnum.NOTIFICADO:
          elemento.nativeElement.style.backgroundColor = 'var(--notificado)';
          break;
        case StatusCobrancaEnum.INSCRITO_DIVIDA_ATIVA:
          elemento.nativeElement.style.backgroundColor =
            'var(--inscrito-divida-ativa)';
          break;
        case StatusCobrancaEnum.PARCELADO:
          elemento.nativeElement.style.backgroundColor = 'var(--parcelado)';
          break;
        case StatusCobrancaEnum.PRIMEIRO_REPARCELAMENTO:
          elemento.nativeElement.style.backgroundColor =
            'var(--cobranca-administrativa)';
          break;
        case StatusCobrancaEnum.SEGUNDO_REPARCELAMENTO:
          elemento.nativeElement.style.backgroundColor =
            'var(--primeiro-reparcelamento)';
          break;
        case StatusCobrancaEnum.PROTESTADO:
          elemento.nativeElement.style.backgroundColor = 'var(--protestado)';
          break;
        case StatusCobrancaEnum.EXECUTADO:
          elemento.nativeElement.style.backgroundColor = 'var(--executado)';
          break;
        case StatusCobrancaEnum.QUITADO:
          elemento.nativeElement.style.backgroundColor = 'var(--quitado)';
          break;
        case StatusCobrancaEnum.PRESCRITO:
          elemento.nativeElement.style.backgroundColor = 'var(--prescrito)';
          break;
        case StatusCobrancaEnum.SUSPENSO:
          elemento.nativeElement.style.backgroundColor = 'var(--suspenso)';
          break;
        case StatusCobrancaEnum.ABSTENCAO:
          elemento.nativeElement.style.backgroundColor = 'var(--abstencao)';
          break;
        case StatusCobrancaEnum.EXCLUIDO:
          elemento.nativeElement.style.backgroundColor = 'var(--excluido)';
          break;
        case StatusCobrancaEnum.BAIXA_MANUAL:
          elemento.nativeElement.style.backgroundColor = 'var(--baixa-manual)';
          break;
        case StatusCobrancaEnum.CANCELADO:
          elemento.nativeElement.style.backgroundColor = 'var(--cancelado)';
          break;
        default:
          elemento.nativeElement.style.backgroundColor = 'red';
          break;
      }
      renderer.addClass(elemento.nativeElement, 'p-2');
      renderer.addClass(elemento.nativeElement, 'rounded-xl');
    });
  }
}
