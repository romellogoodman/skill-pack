export interface LineItem {
  description: string;
  quantity: number;
  /** Price per unit in minor units (cents). Never a float. */
  unitPriceMinor: number;
  /** VAT rate as a percentage, e.g. 20 for 20%. */
  vatRate: number;
}

export interface Invoice {
  number: string;
  issuedOn: string;
  currency: "EUR" | "GBP" | "USD";
  customer: { name: string; address: string[] };
  items: LineItem[];
}
