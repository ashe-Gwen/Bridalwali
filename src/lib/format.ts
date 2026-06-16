// Full INR price formatting in plain English, e.g. 25000 -> "₹25,000",
// 180000 -> "₹180,000".
export function formatPrice(value: number): string {
  return `₹${value.toLocaleString("en-US")}`;
}

export function priceRange(min: number, max: number): string {
  return `${formatPrice(min)} - ${formatPrice(max)}`;
}
