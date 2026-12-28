const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const date = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const dateTime = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export const formatPrice = (paise: number) => inr.format(paise / 100);
export const formatDate = (d: Date | string) => date.format(new Date(d));
export const formatDateTime = (d: Date | string) => dateTime.format(new Date(d));

export const CATEGORY_LABELS = {
  starter: "Starters",
  maincourse: "Main Course",
  rice: "Rice",
  bread: "Breads",
  dessert: "Desserts",
} as const;

/** "vaishak@gmail.com" -> "va•••@gmail.com" (used when demo admins view real visitors). */
export function maskEmail(email: string): string {
  const [local = "", domain = ""] = email.split("@");
  return `${local.slice(0, 2)}•••@${domain}`;
}
export const maskPhone = (phone: string) => phone.replace(/\d(?=\d{2})/g, "•");
