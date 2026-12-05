// Adds business days (Monday to Friday) to a date, without holidays.
export function addBusinessDays(start: Readonly<Date>, days: number): Date {
  const date = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    const weekday = date.getDay();
    if (weekday !== 0 && weekday !== 6) {
      added += 1;
    }
  }
  return date;
}
// Delivery window from the store policy: 7 to 15 business days after payment.
export function deliveryWindow(today: Readonly<Date>): string {
  const from = addBusinessDays(today, 7);
  const to = addBusinessDays(today, 15);
  const day = new Intl.DateTimeFormat("pt-BR", { day: "numeric" });
  const full = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short" });
  const sameMonth = from.getMonth() === to.getMonth();
  return `${sameMonth ? day.format(from) : full.format(from)} e ${full.format(to)}`.replaceAll(
    ".",
    "",
  );
}
