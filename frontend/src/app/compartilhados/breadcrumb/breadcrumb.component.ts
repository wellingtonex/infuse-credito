import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Router,
  NavigationEnd,
  ActivatedRoute,
  RouterModule,
} from '@angular/router';

import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { RoutePartsService } from '../../services/route-parts.service';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
})
export class BreadcrumbComponent implements OnInit, OnDestroy {
  routeParts: any[] = [];
  routerEventSub!: Subscription;

  constructor(
    private router: Router,
    private routePartsService: RoutePartsService,
    private activeRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.updateRouteParts();

    this.routerEventSub = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.updateRouteParts());
  }

  ngOnDestroy(): void {
    this.routerEventSub?.unsubscribe();
  }

  private updateRouteParts(): void {
    this.routeParts = this.routePartsService.generateRouteParts(
      this.activeRoute.snapshot
    );

    this.routeParts.reverse().forEach((item, i) => {
      item.breadcrumb = this.parseText(item);
      item.url = item.urlSegments.map((s: any) => s.path).join('/');
      if (i > 0) {
        item.url = `${this.routeParts[i - 1].url}/${item.url}`;
      }
    });
  }

  private parseText(part: any): string {
    if (!part.breadcrumb) return '';
    return part.breadcrumb.replace(/{{([^{}]*)}}/g, (_: any, key: any) => {
      const value = part.params[key];
      return typeof value === 'string' ? value : `{{${key}}}`;
    });
  }
}
