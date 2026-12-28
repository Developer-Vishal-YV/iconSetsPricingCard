import { Component } from '@angular/core';
import { IconSetsPricingCard } from '../../shared/components/icon-sets-pricing-card/icon-sets-pricing-card';
import { PricingCardData } from '../../core/models/pricingCard.model';

@Component({
  imports: [IconSetsPricingCard],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {

  pricingCard : PricingCardData[] = [
    {
      id:1,
      subscriptionButtonName:"basic",
      subscriptionType:"basic",
      price:60,
      description:"Up to 50 creative & professional icons + one color versions/themes",
      availabilityDetails:[
        {
          availabilityIconLink:"images/tickMarkSymbol.png",
          availabilityIconDescription:"Tick Mark Symbol",
          availabilityFeatures:"Included source files"
        },
        {
          availabilityIconLink:"images/crossMarkSymbol.png",
          availabilityIconDescription:"Cross Mark Symbol",
          availabilityFeatures:"Converted to responsive components"
        }
      ],
    },
    {
      id:2,
      subscriptionButtonName:"standard",
      subscriptionType:"standard",
      price:120,
      description:"Up to 100 creative & professional icons + two color versions/themes per month",
      availabilityDetails:[
        {
          availabilityIconLink:"images/tickMarkSymbol.png",
          availabilityIconDescription:"Tick Mark Symbol",
          availabilityFeatures:"Included source files"
        },
        {
          availabilityIconLink:"images/tickMarkSymbol.png",
          availabilityIconDescription:"Tick Mark Symbol",
          availabilityFeatures:"Converted to responsive components"
        }
      ],
    },
    {
      id:3,
      subscriptionButtonName:"premium",
      subscriptionType:"premium",
      price:180,
      description:"Up to 200 creative & professional icons + four color versions/themes",
      availabilityDetails:[
        {
          availabilityIconLink:"images/tickMarkSymbol.png",
          availabilityIconDescription:"Tick Mark Symbol",
          availabilityFeatures:"Included source files"
        },
        {
          availabilityIconLink:"images/tickMarkSymbol.png",
          availabilityIconDescription:"Tick Mark Symbol",
          availabilityFeatures:"Converted to responsive components"
        }
      ],
    },
  ]

  switchButton(id:number):void{
    console.log("You selected",id);
  }

}
