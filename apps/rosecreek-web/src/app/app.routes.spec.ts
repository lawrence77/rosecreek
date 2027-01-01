import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { StatusComponent } from '@rosecreek/status';
import { appRoutes } from './app.routes';

describe('Coming Soon routes', () => {
  it('keeps the unfinished pages private', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(appRoutes)] });
    const harness = await RouterTestingHarness.create();
    for (const path of [
      '/',
      '/dogs',
      '/litters',
      '/inquiries',
      '/about',
      '/updates',
    ]) {
      await harness.navigateByUrl(path, StatusComponent);
      expect(TestBed.inject(Router).url).toBe('/');
      const page = harness.routeNativeElement;
      expect(page?.querySelector('h1')?.textContent).toContain(
        'Rose Creek Goldens',
      );
      expect(page?.textContent).toContain('Coming soon');
      expect(page?.querySelector('nav, form')).toBeNull();
    }
  });
});
