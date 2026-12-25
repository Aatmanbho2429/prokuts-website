"use server";

import { appendFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { check, type Result } from "./check";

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
  // Hidden from people. Only bots fill it in.
  if (form.get("company")) return { saved: true };

  const { booking, errors } = check(form);
  if (errors) return { errors };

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
        booking.name,
        `https://wa.me/${booking.phone}`,
        booking.email,
        booking.needs,
        booking.date,
        booking.brief,
        booking.channel,
        booking.files,
        booking.style,
      ]),
    );
    return { saved: true };
  } catch (error) {
    console.error("Booking not saved:", error);
    return { failed: true };
  }
}
