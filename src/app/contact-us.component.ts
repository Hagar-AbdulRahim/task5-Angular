import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  template: `
    <div class="static-page">
      <h1>Contact Us</h1>
      <p>Have any questions? Reach out to us through the following channels:</p>
      <div class="contact-methods">
        <p>📧 Email: <strong>support@learningplatform.com</strong></p>
        <p>📞 Phone: <strong>+20 123 456 7890</strong></p>
        <p>📍 Address: <strong>123 Education St, Smart Village, Cairo</strong></p>
      </div>
    </div>
  `,
  styles: [` .static-page { padding: 40px; } .contact-methods { margin-top: 20px; line-height: 2; } `]
})
export class ContactUsComponent {}
