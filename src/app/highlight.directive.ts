import { Directive, ElementRef, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective {
  @Input('appHighlight') highlightColor = 'yellow';

  @HostBinding('style.backgroundColor') backgroundColor = '';

  @HostBinding('style.transition') transition = 'background-color 180ms ease';

  constructor(private readonly elementRef: ElementRef<HTMLElement>) {}

  @HostListener('mouseenter') onMouseEnter(): void {
    this.backgroundColor = this.highlightColor || 'yellow';
    this.elementRef.nativeElement.style.setProperty('--hover-accent', this.backgroundColor);
  }

  @HostListener('mouseleave') onMouseLeave(): void {
    this.backgroundColor = '';
    this.elementRef.nativeElement.style.removeProperty('--hover-accent');
  }
}
