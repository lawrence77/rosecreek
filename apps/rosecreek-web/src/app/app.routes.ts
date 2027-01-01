import { Routes } from '@angular/router';
import { StatusComponent } from '@rosecreek/status';

// Keep full-site.routes.ts out of the public build until the content is approved.
export const appRoutes: Routes = [
  { path: '', component: StatusComponent, pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
