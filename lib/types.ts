export type AvailabilityRequest = {
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  adults: number;
  children: number;
};

export type NightlyRate = {
  date: string;
  amount: number;
  currency: string;
};

export type AvailabilityResult = {
  available: boolean;
  propertyName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  currency: string;
  nightlyRates: NightlyRate[];
  subtotal: number;
  taxes: number;
  fees: number;
  total: number;
  depositAmount?: number | null;
  restrictions?: string[];
  alternatives?: { checkIn: string; checkOut: string }[];
  message?: string;
};

export type ReservationRequest = AvailabilityRequest & {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  specialRequests?: string;
  arrivalTime?: string;
  services?: string[];
  acceptedPolicies: boolean;
};

export type ReservationResponse = {
  reference: string;
  status: string;
  statusLabel: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  guestName: string;
  email: string;
  total?: number;
  currency?: string;
  message: string;
  trackingToken: string;
};

export type ReservationStatus = {
  reference: string;
  status: string;
  statusLabel: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  guestName: string;
  total?: number;
  currency?: string;
  paymentStatus?: string;
  updatedAt?: string;
  notes?: string;
};
