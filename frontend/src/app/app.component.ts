import { BreadcrumbComponent } from './compartilhados/breadcrumb/breadcrumb.component';
import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { CustomSidenavComponent } from './compartilhados/custom-sidenav/custom-sidenav.component';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    RouterModule,
    CustomSidenavComponent,
    BreadcrumbComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private iconRegistry = inject(MatIconRegistry);
  private sanitizer = inject(DomSanitizer);

  collapsed = signal(false);
  sidenavWidth = computed(() => (this.collapsed() ? '5%' : '16%'));

  constructor() {
    this.iconRegistry.addSvgIcon(
      'notificacoes',
      this.sanitizer.bypassSecurityTrustResourceUrl('/svg/notificacoes.svg')
    );
    this.iconRegistry.addSvgIcon(
      'cobranca',
      this.sanitizer.bypassSecurityTrustResourceUrl('/svg/cobranca.svg')
    );
    this.iconRegistry.addSvgIcon(
      'parametrizacoes',
      this.sanitizer.bypassSecurityTrustResourceUrl('/svg/parametrizacoes.svg')
    );
    this.iconRegistry.addSvgIcon(
      'receitas',
      this.sanitizer.bypassSecurityTrustResourceUrl('/svg/receitas.svg')
    );
    this.iconRegistry.addSvgIcon(
      'cobranca-detail',
      this.sanitizer.bypassSecurityTrustResourceUrl('/svg/cobranca-detail.svg')
    );
  }
}
