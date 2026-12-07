export interface Station {
  id: string;
  name: string;
  code: string;
  countryCode: string;
  latitude: number;
  longitude: number;
}

export interface Price {
  amount: number; // in pence
  currency: string;
}

export interface Journey {
  id: string;
  originId: string;
  destinationId: string;
  departAt: string;
  arriveAt: string;
  price: Price;
  changes: number;
  carrier: string;
  isCancelled: boolean;
  disruptionMessage: string | null;
}
