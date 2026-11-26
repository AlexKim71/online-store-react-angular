import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DemoRoleService } from './core/state/demo-role.service';
import { SelectionService } from './core/state/selection.service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly demoRole = inject(DemoRoleService);
  protected readonly selection = inject(SelectionService);
}
