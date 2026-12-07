// The same shapes the API sends back.

export interface Station {
  id: string;
  name: string;
  code: string;
  countryCode: string;
  latitude: number;
  longitude: number;
}

export interface Journey {
  id: string;
  originId: string;
  destinationId: string;
  departAt: string;
  arriveAt: string;
  price: { amount: number; currency: string }; // amount is in pence
  changes: number;
  carrier: string;
  isCancelled: boolean;
  disruptionMessage: string | null;
  durationMinutes: number; // added in API Level 4
}
