import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IconSetsPricingCard } from './icon-sets-pricing-card';

describe('IconSetsPricingCard', () => {
  let component: IconSetsPricingCard;
  let fixture: ComponentFixture<IconSetsPricingCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconSetsPricingCard],
    }).compileComponents();

    fixture = TestBed.createComponent(IconSetsPricingCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
