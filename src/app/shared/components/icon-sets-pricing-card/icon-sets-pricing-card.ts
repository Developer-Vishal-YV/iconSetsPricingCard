import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PricingCardData } from '../../../core/models/pricingCard.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-icon-sets-pricing-card',
  templateUrl: './icon-sets-pricing-card.html',
})
export class IconSetsPricingCard {

  @Input() pricingCard : PricingCardData[] = [];
  @Output() trigger = new EventEmitter<number>();
  activeID : number = 2;

  switchSubscriptionType(id:number):void{
    this.activeID = id;
    this.trigger.emit(id);
  }

}
