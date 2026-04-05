import { Component } from '@angular/core';

@Component({
  selector: 'app-about-us',
  standalone: true,
  template: `
    <div class="static-page">
      <h1>About Our Platform</h1>
      <p>We are a leading provider of online developer training. Our goal is to empower individuals with the skills they need to succeed in the tech industry.</p>
      <ul>
        <li>Founded: 2024</li>
        <li>Location: Cairo, Egypt</li>
        <li>Students: 10,000+</li>
      </ul>
    </div>
  `,
  styles: [` .static-page { padding: 40px; } ul { list-style: square; margin-top: 20px; font-size: 1.1rem; } `]
})
export class AboutUsComponent {}
