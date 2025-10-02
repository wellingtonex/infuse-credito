import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-painel',
  imports: [CommonModule],
  templateUrl: './painel.component.html',
  styleUrl: './painel.component.scss',
})
export class PainelComponent {
  variant = input<'branco' | 'cinza'>('branco');
  titulo = input<string>();
}
