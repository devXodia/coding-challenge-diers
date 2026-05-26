import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseWidgetCard } from './base-widget-card';

describe('BaseWidgetCard', () => {
  let component: BaseWidgetCard;
  let fixture: ComponentFixture<BaseWidgetCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaseWidgetCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaseWidgetCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
