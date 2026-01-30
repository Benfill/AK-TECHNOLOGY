import { unstable_noStore as noStore } from "next/cache";
import { readSheet, writeSheet } from "@/lib/sheets";

export type ContactStatus = "new" | "in_progress" | "closed";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  createdAt: string;
  status: ContactStatus;
};

function asString(v: unknown) {
  if (v === null || v === undefined) return "";
  return String(v);
}

function parseStatus(v: unknown): ContactStatus {
  const s = asString(v).trim().toLowerCase();
  if (s === "new" || s === "in_progress" || s === "closed") return s;
  return "new";
}

function parseContacts(values: unknown[][]): ContactMessage[] {
  if (!values.length) return [];
  const header = (values[0] ?? []).map((v) => asString(v).trim().toLowerCase());
  const hasHeader = header.includes("id") && header.includes("email");
  const rows = hasHeader ? values.slice(1) : values;

  const idx = (key: string, fallback: number) => {
    const i = header.indexOf(key);
    return i >= 0 ? i : fallback;
  };

  const iId = idx("id", 0);
  const iName = idx("name", 1);
  const iEmail = idx("email", 2);
  const iPhone = idx("phone", 3);
  const iMessage = idx("message", 4);
  const iCreatedAt = idx("createdat", 5);
  const iStatus = idx("status", 6);

  return rows
    .map((row) => {
      const r = row ?? [];
      const c: ContactMessage = {
        id: asString(r[iId]),
        name: asString(r[iName]),
        email: asString(r[iEmail]),
        phone: asString(r[iPhone]) || null,
        message: asString(r[iMessage]),
        createdAt: asString(r[iCreatedAt]),
        status: parseStatus(r[iStatus])
      };
      if (!c.id) return null;
      return c;
    })
    .filter((c): c is ContactMessage => Boolean(c));
}

export async function getAllContacts() {
  noStore();
  const values = await readSheet("Contacts!A1:G");
  const contacts = parseContacts(values);
  return contacts.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getAllContactsSafe() {
  try {
    const contacts = await getAllContacts();
    return { contacts, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load contacts.";
    console.error(message);
    return { contacts: [] as ContactMessage[], error: message };
  }
}

async function findContactRowById(id: string) {
  const values = await readSheet("Contacts!A2:A");
  const idx = values.findIndex((r) => asString(r?.[0]) === id);
  if (idx === -1) return null;
  return idx + 2;
}

export async function updateContactStatus(id: string, status: ContactStatus) {
  const row = await findContactRowById(id);
  if (!row) throw new Error("Contact not found.");
  // Column G is "status" (header can be added later, value will still be written)
  await writeSheet(`Contacts!G${row}:G${row}`, [[status]]);
  return true;
}

