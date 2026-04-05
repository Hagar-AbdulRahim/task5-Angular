import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div class="static-page">
      <h1>Welcome to Our Learning Platform</h1>
      <p>This is the home page. Explore our professional courses and start your journey today!</p>
      <div class="features">
        <div class="feature">
          <h3>Quality Content</h3>
          <p>Expert-led courses in Web, Backend, and Design.</p>
        </div>
        <div class="feature">
          <h3>Flexible Learning</h3>
          <p>Learn at your own pace from anywhere in the world.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .static-page { padding: 40px; text-align: center; }
    .features { display: flex; gap: 20px; justify-content: center; margin-top: 30px; }
    .feature { padding: 20px; border: 1px solid #ddd; border-radius: 8px; width: 250px; }
  `]
})
export class HomeComponent {}
