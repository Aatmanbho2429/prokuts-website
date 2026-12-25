"use server";

import { appendFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { choices } from "@/services";

export type Result = {
  saved?: boolean;
  failed?: boolean;
  errors?: Partial<Record<"needs" | "name" | "whatsapp" | "email" | "brief" | "date", string>>;
};

/*
 * Bookings are added to data/bookings.csv, which opens in Excel, Numbers or Google Sheets.
 * This needs a server with a disk. On Vercel and similar hosts, replace the writes below
 * with an email or a database.
 */
const folder = join(process.cwd(), "data");
const file = join(folder, "bookings.csv");
const columns = ["Booked at", "Name", "WhatsApp", "Email", "Needs", "Needed by", "What to make", "Channel or website", "Files", "Style they like"];

/** Quotes a value, and stops a spreadsheet from running it as a formula. */
const cell = (value: string) => `"${value.replace(/^[=+\-@\t\r]/, "'$&").replaceAll('"', '""')}"`;
const row = (values: string[]) => `${values.map(cell).join(",")}\n`;

export async function book(_: Result, form: FormData): Promise<Result> {
  const text = (name: string, max = 300) => String(form.get(name) ?? "").trim().slice(0, max);

  // Hidden from people. Only bots fill it in.
  if (text("company")) return { saved: true };

  const needs = choices.filter((choice) => form.getAll("needs").includes(choice));
  const name = text("name");
  const email = text("email");
  const brief = text("brief", 3000);
  const date = text("date", 10);
  const digits = text("whatsapp").replace(/\D/g, "").replace(/^0+/, "");
  const phone = digits.length === 10 ? `91${digits}` : digits;
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  const errors: Result["errors"] = {};
  if (!needs.length) errors.needs = "Choose at least one. “Not sure yet” is fine.";
  if (!name) errors.name = "Tell us your name.";
  if (phone.length < 11 || phone.length > 15) errors.whatsapp = "Enter a 10-digit number, or start with your country code.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (!brief) errors.brief = "Tell us what to make. One line is enough.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = "Choose a date.";
  else if (date < today) errors.date = "Choose today or a later date.";
  if (Object.keys(errors).length) return { errors };

  try {
    await mkdir(folder, { recursive: true });
    // The first characters tell Excel the file is UTF-8, so Hindi names and ₹ stay readable.
    await writeFile(file, `\uFEFF${row(columns)}`, { flag: "wx" }).catch((error) => {
      if (error.code !== "EEXIST") throw error;
    });
    await appendFile(
      file,
      row([
        new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        name,
        `https://wa.me/${phone}`,
        email,
        needs.join("; "),
        date,
        brief,
        text("channel"),
        text("files", 1000),
        text("style", 1000),
      ]),
    );
    return { saved: true };
  } catch (error) {
    console.error("Booking not saved:", error);
    return { failed: true };
  }
}
