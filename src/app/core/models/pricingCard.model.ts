export interface PricingCardData {
  id:number;
  subscriptionButtonName:string;
  subscriptionType:string;
  price:number;
  description:string;
  availabilityDetails:Availability[];
}

export interface Availability {
  availabilityIconLink:string;
  availabilityIconDescription:string;
  availabilityFeatures:string;
}
