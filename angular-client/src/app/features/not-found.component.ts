import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="panel">
      <h1>Сторінку або запис не знайдено</h1>
      <p>Перевірте адресу та спробуйте ще раз.</p>
      <a routerLink="/">На дашборд</a>
    </section>
  `,
})
export class NotFoundComponent {}
