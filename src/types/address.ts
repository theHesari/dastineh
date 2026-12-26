export interface NewAddress {
  recipient: string;
  phone: string; // 09xxxxxxxxx
  province: string;
  city: string;
  street: string;
  postalCode: string; // 10 digits
}

export interface Address extends NewAddress {
  id: string;
}
