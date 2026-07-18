const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});

export function money(amount) {
  return currencyFormatter.format(Number(amount || 0));
}

export function dateShort(dateValue) {
  return shortDateFormatter.format(new Date(dateValue));
}
