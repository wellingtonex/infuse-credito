import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';

export class DataTableEvent {
  pageEvent: PageEvent = { length: 0, pageIndex: 0, pageSize: 10 };
  sort: Sort = { active: 'id', direction: 'asc' };
}
