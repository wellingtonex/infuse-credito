import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

interface Filtro {
  campo: string;
  valor: string;
}

@Component({
  selector: 'app-receitas',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatChipsModule,
    MatIconModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
  ],
  templateUrl: './receitas.component.html',
  styleUrl: './receitas.component.scss',
})
export class ReceitasComponent {
  filtrosDisponiveis = ['Nome', 'CPF', 'Email'];
  filtros = signal<Filtro[]>([]);
  inputBusca = signal<string>('');

  adicionarFiltro(busca: string) {
    const [campo, ...valorArray] = busca.split(':');
    const valor = valorArray.join(':').trim();

    if (!campo || !valor) return;

    const campoFormatado = campo.trim();
    const filtroExistente = this.filtros().find(
      (f) => f.campo === campoFormatado
    );

    if (!filtroExistente) {
      this.filtros.update((fs) => [...fs, { campo: campoFormatado, valor }]);
      this.inputBusca.set('');
    } else {
      alert('Este filtro já foi adicionado!');
    }
  }

  removerFiltro(index: number) {
    this.filtros.update((fs) => fs.filter((_, i) => i !== index));
  }
}
