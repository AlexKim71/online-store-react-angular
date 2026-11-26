import { Directive, ElementRef, HostListener, OnDestroy, inject } from '@angular/core';

@Directive({ selector: 'form[appFocusFirstInvalid]', standalone: true })
export class FocusFirstInvalidDirective implements OnDestroy {
  private readonly element = inject(ElementRef<HTMLFormElement>);
  private timerId: number | undefined;

  @HostListener('submit')
  focusInvalidControl() {
    this.timerId = window.setTimeout(() => {
      const invalid = this.element.nativeElement.querySelector(
        '[aria-invalid="true"], .ng-invalid[formControlName]',
      );
      if (invalid instanceof HTMLElement) invalid.focus();
    });
  }

  ngOnDestroy() {
    if (this.timerId !== undefined) window.clearTimeout(this.timerId);
  }
}
