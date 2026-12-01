import { services, stylists } from "../salon";

export const lengths = [
  { id: "short", name: "Short", adjustment: 0, minutes: 0 },
  { id: "medium", name: "Medium", adjustment: 80, minutes: 0 },
  { id: "long", name: "Long", adjustment: 150, minutes: 15 },
];

export const sampleTimeSlots = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];

const dateFormatter = new Intl.DateTimeFormat("en-HK", {
  timeZone: "Asia/Hong_Kong",
  weekday: "short",
  day: "numeric",
  month: "short",
});

export function sampleDates() {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Hong_Kong", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today + "T04:00:00Z");
    date.setUTCDate(date.getUTCDate() + index + 1);
    return { id: date.toISOString(), label: dateFormatter.format(date), weekday: date.getUTCDay() };
  });
}

export function scheduleIsOpen(weekday: number, stylistId: string) {
  return weekday !== 1 && !(stylistId === "aki" && weekday === 0) && !(stylistId === "ren" && weekday === 2);
}

export function timeIsOpen(slot: string, weekday: number, duration: number) {
  const index = sampleTimeSlots.indexOf(slot);
  if (index < 0) return false;
  const [hour, minute] = slot.split(":").map(Number);
  return hour * 60 + minute + duration <= 19 * 60 && (index + weekday) % 4 !== 2;
}

export const emptyDetails = { name: "", phone: "", email: "", notes: "" };

export type BookingDraft = {
  step: number;
  serviceId: string;
  stylistId: string;
  lengthId: string;
  dateId: string;
  time: string;
  details: typeof emptyDetails;
  cancelled: boolean;
};

export function restoreDraft(key: string, initial: BookingDraft, dates: ReturnType<typeof sampleDates>): BookingDraft {
  try {
    const draft = JSON.parse(sessionStorage.getItem(key) ?? "null") as BookingDraft | null;
    if (!draft || !Number.isInteger(draft.step) || draft.step < 0 || draft.step > 5) return initial;
    if ([draft.serviceId, draft.stylistId, draft.lengthId, draft.dateId, draft.time].some((value) => typeof value !== "string")) return initial;
    if (!draft.details || Object.keys(emptyDetails).some((field) => typeof draft.details[field as keyof typeof emptyDetails] !== "string")) return initial;
    if (typeof draft.cancelled !== "boolean") return initial;

    const service = services.find((item) => item.id === draft.serviceId);
    const stylist = stylists.find((item) => item.id === draft.stylistId);
    const length = lengths.find((item) => item.id === draft.lengthId);
    if ((!service && (draft.serviceId || draft.step > 0)) || !length) return initial;
    if (draft.stylistId && (!stylist || (service && !stylist.services.includes(service.id)))) return initial;
    if (draft.cancelled && draft.step === 5) return draft;

    const date = dates.find((item) => item.id === draft.dateId);
    if (date && scheduleIsOpen(date.weekday, draft.stylistId)) {
      if (service && timeIsOpen(draft.time, date.weekday, service.duration + length.minutes)) return draft;
      return { ...draft, step: Math.min(draft.step, 2), time: "" };
    }
    return { ...draft, step: Math.min(draft.step, 2), dateId: "", time: "" };
  } catch {
    return initial;
  }
}
