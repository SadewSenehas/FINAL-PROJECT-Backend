import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="container py-4">
      <h1 class="h4 mb-4">Item Manager</h1>
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
