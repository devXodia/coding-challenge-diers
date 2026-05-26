import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  contentChild,
  input,
  TemplateRef,
  viewChild,
  OnInit,
  signal,
  WritableSignal,
  InputSignal,
} from '@angular/core';
import { CardContentDirective } from '../cardContent.directive';

@Component({
  selector: 'app-base-widget-card',
  imports: [NgTemplateOutlet, CardContentDirective],
  templateUrl: './base-widget-card.html',
  styleUrl: './base-widget-card.css',
})
export class BaseWidgetCard {
  title = input.required();
  customClass: InputSignal<string | undefined> = input();
  templateRef = contentChild.required(CardContentDirective, { read: TemplateRef });
}
