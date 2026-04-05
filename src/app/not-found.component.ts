import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <a routerLink="/home" class="back-link">Go to Home</a>
    </div>
  `,
  styles: [`
    .not-found { text-align: center; padding: 100px 20px; font-family: sans-serif; }
    h1 { font-size: 3rem; color: #d32f2f; }
    p { font-size: 1.2rem; color: #555; }
    .back-link { display: inline-block; margin-top: 20px; color: #1976d2; font-weight: bold; text-decoration: none; border-bottom: 2px solid; }
  `]
})
export class NotFoundComponent {}
