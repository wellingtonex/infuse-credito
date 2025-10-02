import { Component, inject, model } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Cobranca } from '../../cobranca';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { NgxMaskDirective } from 'ngx-mask';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-detalhe-cobranca-modal',
  imports: [
    MatButtonModule,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatCardModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    NgxMaskDirective,
    MatIconModule,
  ],
  templateUrl: './detalhe-cobranca-modal.component.html',
  styleUrl: './detalhe-cobranca-modal.component.scss',
})
export class DetalheCobrancaModalComponent {
  readonly dialogRef = inject(MatDialogRef<DetalheCobrancaModalComponent>);
  readonly data = inject<Cobranca>(MAT_DIALOG_DATA);
  readonly cobranca = model(this.data);

  debitoFormBuilder = inject(FormBuilder);

  protected debitoForm = this.debitoFormBuilder.group({
    origem: [this.cobranca().debito.origem],
    descricao: [this.cobranca().debito.descricao],
    valorGerado: [this.cobranca().debito.valorGerado],
    jurosMultas: [9000], //TODO SABER DE ONDE VEM, SE É CALCULADO
    valorCorrigido: [9000], //TODO SABER DE ONDE VEM, SE É CALCULADO
    valorPago: [this.cobranca().debito.valorPago],
    saldoDevedorAtualizado: [9000], //TODO SABER DE ONDE VEM, SE É CALCULADO
    dataVencimento: [new Date()],
    dataPrescricao: [this.cobranca().debito.dataPrescricao],

    numeroProcessoCobrancaDetran: [
      this.cobranca().processo.numeroProcessoCobrancaDetran,
    ],
    processoSei: [this.cobranca().processo.processoSei],
    processoJudicial: [this.cobranca().processo.processoJudicial],
    orgaoGerador: [this.cobranca().processo.orgaoGerador],
    dataHoraCriacao: [this.cobranca().processo.dataHoraCriacao],
    tipoPasta: [this.cobranca().processo.tipoPasta],
    pasta: [this.cobranca().processo.pasta],

    nomeContribuinte: [this.cobranca().veiculo.contribuinte.nome],
    cpfCNPJContribuinte: [this.cobranca().veiculo.contribuinte.cpfCnpj],
    enderecoContribuinte: ['QUADRA 000 LT 00 AP 000, REC EMAS - BRASÍLIA/DF'], //TODO SABER DE ONDE VEM, SE É CALCULADO
    cepContribuinte: ['00.000-000'], //TODO SABER DE ONDE VEM, SE É CALCULADO
    emailContribuinte: ['beltrano@test.com'],
    telefoneContribuinte: ['(61) 00000-0000'],

    chassi: [this.cobranca().veiculo.chassi],
    placa: [this.cobranca().veiculo.placa],
  });

  constructor() {
    // this.debitoForm.
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  confirmar() {
    this.dialogRef.close(this.cobranca().situacao);
  }
}
