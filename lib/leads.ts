import { unstable_noStore as noStore } from "next/cache";
import { readSheet, writeSheet } from "@/lib/sheets";

export type LeadStatus = "new" | "in_progress" | "quoted" | "won" | "lost" | "closed";

export type Lead = {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string | null;
  createdAt: string;
  status: LeadStatus;
};

function asString(v: unknown) {
  if (v === null || v === undefined) return "";
  return String(v);
}

function parseStatus(v: unknown): LeadStatus {
  const s = asString(v).trim().toLowerCase();
  if (s === "new" || s === "in_progress" || s === "quoted" || s === "won" || s === "lost" || s === "closed") return s;
  return "new";
}

function parseLeads(values: unknown[][]): Lead[] {
  if (!values.length) return [];
  const header = (values[0] ?? []).map((v) => asString(v).trim().toLowerCase());
  const hasHeader = header.includes("id") && header.includes("productid") && header.includes("productname");
  const rows = hasHeader ? values.slice(1) : values;

  const idx = (key: string, fallback: number) => {
    const i = header.indexOf(key);
    return i >= 0 ? i : fallback;
  };

  const iId = idx("id", 0);
  const iProductId = idx("productid", 1);
  const iProductSlug = idx("productslug", 2);
  const iProductName = idx("productname", 3);
  const iName = idx("name", 4);
  const iEmail = idx("email", 5);
  const iPhone = idx("phone", 6);
  const iCompany = idx("company", 7);
  const iMessage = idx("message", 8);
  const iCreatedAt = idx("createdat", 9);
  const iStatus = idx("status", 10);

  return rows
    .map((row) => {
      const r = row ?? [];
      const lead: Lead = {
        id: asString(r[iId]),
        productId: asString(r[iProductId]),
        productSlug: asString(r[iProductSlug]),
        productName: asString(r[iProductName]),
        name: asString(r[iName]),
        email: asString(r[iEmail]),
        phone: asString(r[iPhone]) || null,
        company: asString(r[iCompany]) || null,
        message: asString(r[iMessage]) || null,
        createdAt: asString(r[iCreatedAt]),
        status: parseStatus(r[iStatus])
      };
      if (!lead.id) return null;
      return lead;
    })
    .filter((l): l is Lead => Boolean(l));
}

export async function getAllLeads() {
  noStore();
  const values = await readSheet("Leads!A1:K");
  const leads = parseLeads(values);
  return leads.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getAllLeadsSafe() {
  try {
    const leads = await getAllLeads();
    return { leads, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load leads.";
    console.error(message);
    return { leads: [] as Lead[], error: message };
  }
}

async function findLeadRowById(id: string) {
  const values = await readSheet("Leads!A2:A");
  const idx = values.findIndex((r) => asString(r?.[0]) === id);
  if (idx === -1) return null;
  return idx + 2;
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  const row = await findLeadRowById(id);
  if (!row) throw new Error("Lead not found.");
  await writeSheet(`Leads!K${row}:K${row}`, [[status]]);
  return true;
}

