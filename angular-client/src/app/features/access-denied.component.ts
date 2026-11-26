import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="panel">
      <h1>Доступ до редактора вимкнено</h1>
      <p>Перемкніть демонстраційну роль у верхній панелі або поверніться до каталогу.</p>
      <a routerLink="/catalog">До каталогу</a>
    </section>
  `,
})
export class AccessDeniedComponent {}
