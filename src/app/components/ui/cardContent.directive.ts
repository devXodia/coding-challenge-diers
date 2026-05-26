import { Directive, inject, TemplateRef } from '@angular/core';

@Directive({
  selector: '[cardContent]',
})
export class CardContentDirective {
  private fragment = inject(TemplateRef);
}
