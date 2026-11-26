import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-content-panel',
  standalone: true,
  template: `
    <section class="content-panel">
      @if (title) { <h2>{{ title }}</h2> }
      <div class="content-panel__body"><ng-content /></div>
      <footer class="content-panel__actions"><ng-content select="[panel-actions]" /></footer>
    </section>
  `,
})
export class ContentPanelComponent {
  @Input() title = '';
}
