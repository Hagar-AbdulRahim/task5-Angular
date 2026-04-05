import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appDisableAfterClick]',
  standalone: true
})
export class DisableAfterClickDirective {
  constructor(private el: ElementRef) {}

  @HostListener('click')
  onClick() {
    const originalText = this.el.nativeElement.textContent;

    this.el.nativeElement.disabled = true;
    this.el.nativeElement.textContent = 'Processing...';

    setTimeout(() => {
      this.el.nativeElement.textContent = originalText;
      this.el.nativeElement.disabled = false;
    }, 3000);
  }
}
