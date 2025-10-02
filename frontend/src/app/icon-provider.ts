import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
} from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

export function provideCustomIcons(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: 'CUSTOM_ICONS',
      useFactory: () => {
        const registry = inject(MatIconRegistry);
        const sanitizer = inject(DomSanitizer);

        registry.addSvgIcon(
          'bell',
          sanitizer.bypassSecurityTrustResourceUrl('/bell.svg')
        );

        return true;
      },
    },
  ]);
}
