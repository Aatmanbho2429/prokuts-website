import { choices } from "@/services";

export type Result = {
  saved?: boolean;
  /** Everything was filled in right, but this copy of the site cannot save it. */
  preview?: boolean;
  failed?: boolean;
  errors?: Partial<Record<"needs" | "name" | "whatsapp" | "email" | "brief" | "date", string>>;
};

/** Reads the booking form. Gives back the booking, and what is wrong with it, if anything. */
export function check(form: FormData) {
  const text = (name: string, max = 300) => String(form.get(name) ?? "").trim().slice(0, max);
  const digits = text("whatsapp").replace(/\D/g, "").replace(/^0+/, "");
  const booking = {
    name: text("name"),
    phone: digits.length === 10 ? `91${digits}` : digits,
    email: text("email"),
    needs: choices.filter((choice) => form.getAll("needs").includes(choice)).join("; "),
    date: text("date", 10),
    brief: text("brief", 3000),
    channel: text("channel"),
    files: text("files", 1000),
    style: text("style", 1000),
  };
  const { name, phone, email, needs, date, brief } = booking;
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  const errors: NonNullable<Result["errors"]> = {};
  if (!needs) errors.needs = "Choose at least one. “Not sure yet” is fine.";
  if (!name) errors.name = "Tell us your name.";
  if (phone.length < 11 || phone.length > 15) errors.whatsapp = "Enter a 10-digit number, or start with your country code.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (!brief) errors.brief = "Tell us what to make. One line is enough.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = "Choose a date.";
  else if (date < today) errors.date = "Choose today or a later date.";

  return { booking, errors: Object.keys(errors).length ? errors : undefined };
}
