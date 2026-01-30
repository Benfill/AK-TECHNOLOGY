import { getAllCategoriesSafe, createCategory, type CategoryKind } from "@/lib/categories";
import { getAllProductsSafe, createProduct } from "@/lib/products";
import { getAllServicesSafe, createService } from "@/lib/services";
import { readSheet, writeSheet } from "@/lib/sheets";
import { slugify } from "@/lib/slug";

type SeedResult = {
  created: {
    categories: number;
    products: number;
    services: number;
  };
  skipped: {
    categories: number;
    products: number;
    services: number;
  };
};

function isSheetEmpty(row: unknown[] | undefined) {
  if (!row) return true;
  return row.every((v) => String(v ?? "").trim() === "");
}

async function ensureHeaderIfEmpty(range: string, header: string[]) {
  const values = await readSheet(range);
  const first = values?.[0];
  if (!values.length || isSheetEmpty(first)) {
    await writeSheet(range, [header]);
  }
}

export async function seedDemoData(): Promise<SeedResult> {
  // Only writes a header row if the sheet is empty.
  await ensureHeaderIfEmpty("Categories!A1:G1", [
    "id",
    "slug",
    "name",
    "kind",
    "description",
    "createdAt",
    "updatedAt"
  ]);
  await ensureHeaderIfEmpty("Products!A1:K1", [
    "id",
    "slug",
    "name",
    "shortDescription",
    "description",
    "imageUrl",
    "category",
    "quantity",
    "price",
    "createdAt",
    "updatedAt"
  ]);
  await ensureHeaderIfEmpty("Services!A1:I1", [
    "id",
    "slug",
    "name",
    "shortDescription",
    "description",
    "imageUrl",
    "category",
    "createdAt",
    "updatedAt"
  ]);

  const [catsRes, productsRes, servicesRes] = await Promise.all([
    getAllCategoriesSafe(),
    getAllProductsSafe(),
    getAllServicesSafe()
  ]);

  const existingCategoryNames = new Set(catsRes.categories.map((c) => c.name.trim().toLowerCase()));
  const existingProductSlugs = new Set(productsRes.products.map((p) => p.slug.trim().toLowerCase()));
  const existingServiceSlugs = new Set(servicesRes.services.map((s) => s.slug.trim().toLowerCase()));

  const seedCategories: Array<{
    name: string;
    kind: CategoryKind;
    description: string;
  }> = [
    { name: "IT Equipment", kind: "both", description: "Laptops, desktops, printers, servers and accessories." },
    { name: "Office Furniture", kind: "both", description: "Ergonomic desks, chairs, storage and meeting rooms." },
    { name: "Security Systems", kind: "both", description: "CCTV, access control, alarms and monitoring." },
    { name: "Office Supplies", kind: "both", description: "Consumables, paper, ink/toner and daily essentials." },
    { name: "Networking", kind: "both", description: "Switching, Wi‑Fi, routing and structured cabling." },
    { name: "Printing", kind: "both", description: "Printers, scanners and managed printing solutions." },
    { name: "Access Control", kind: "both", description: "Badges, locks, readers and attendance systems." },
    { name: "Videoconferencing", kind: "both", description: "Meeting room kits, screens, audio and cameras." }
  ];

  let createdCategories = 0;
  let skippedCategories = 0;
  for (const c of seedCategories) {
    const key = c.name.trim().toLowerCase();
    if (existingCategoryNames.has(key)) {
      skippedCategories++;
      continue;
    }
    await createCategory({ name: c.name, kind: c.kind, description: c.description });
    existingCategoryNames.add(key);
    createdCategories++;
  }

  const seedServices = [
    {
      name: "Installation & setup",
      category: "IT Equipment",
      shortDescription: "On-site installation, configuration and handover.",
      description:
        "We install and configure equipment on-site: laptops, printers, network gear, CCTV and access control.\nWe verify everything and provide a clear handover.",
      imageUrl:
        "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Maintenance & repair",
      category: "IT Equipment",
      shortDescription: "Preventive maintenance and fast troubleshooting.",
      description:
        "Preventive maintenance, diagnostics and repair.\nWe help you reduce downtime and keep your team productive.",
      imageUrl:
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Network administration",
      category: "Networking",
      shortDescription: "Wi‑Fi, switching, routing, VPN and monitoring.",
      description:
        "Design, installation and administration for your network.\nWe support Wi‑Fi coverage, switching, routing, VPN and monitoring.",
      imageUrl:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Security & surveillance",
      category: "Security Systems",
      shortDescription: "Firewall, endpoint protection, CCTV and access control.",
      description:
        "We help secure your office: firewall, endpoint protection, CCTV and access control.\nWe also provide installation and after‑sales support.",
      imageUrl:
        "https://images.unsplash.com/photo-1563986768711-b3bde3dc821e?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Printing solutions",
      category: "Printing",
      shortDescription: "Printers, consumables and setup for teams.",
      description:
        "Printer selection, setup, consumables and maintenance.\nFrom single-office devices to fleet setups.",
      imageUrl:
        "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "After‑sales support",
      category: "IT Equipment",
      shortDescription: "Warranty follow‑up and reliable support.",
      description:
        "After delivery we stay with you: troubleshooting, warranty follow‑up and recommendations for upgrades.",
      imageUrl:
        "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  let createdServices = 0;
  let skippedServices = 0;
  for (const s of seedServices) {
    const slug = slugify(s.name);
    if (existingServiceSlugs.has(slug)) {
      skippedServices++;
      continue;
    }
    await createService({
      name: s.name,
      slug,
      category: s.category,
      shortDescription: s.shortDescription,
      description: s.description,
      imageUrl: s.imageUrl
    });
    existingServiceSlugs.add(slug);
    createdServices++;
  }

  const seedProducts = [
    {
      name: "HP ProBook 450",
      category: "IT Equipment",
      shortDescription: "Business laptop for daily work and mobility.",
      description:
        "Business-ready laptop with solid performance and reliable build quality.\nAsk for RAM/storage options and warranty.",
      imageUrl:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Lenovo ThinkPad (Business series)",
      category: "IT Equipment",
      shortDescription: "Durable laptop line for teams and fleets.",
      description:
        "Great for company fleets: reliability, keyboard comfort, and service options.\nWe propose models based on your use case.",
      imageUrl:
        "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Dell OptiPlex Desktop",
      category: "IT Equipment",
      shortDescription: "Compact office desktop for stable productivity.",
      description:
        "Office desktop with easy maintenance and stable performance.\nWe can bundle monitor, keyboard, and installation.",
      imageUrl:
        "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Epson EcoTank Printer",
      category: "Printing",
      shortDescription: "Low-cost printing with refillable ink tanks.",
      description:
        "Ideal for teams that print often.\nWe help choose the right model and provide inks/consumables.",
      imageUrl:
        "https://images.unsplash.com/photo-1587574293340-e0011c4e8f58?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Canon Multifunction Printer",
      category: "Printing",
      shortDescription: "Print, scan and copy for office workflows.",
      description:
        "Reliable multifunction printer.\nAsk for recommended consumables and setup options.",
      imageUrl:
        "https://images.unsplash.com/photo-1586282391129-76a6df230234?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Fortinet Firewall (SMB/Enterprise)",
      category: "Security Systems",
      shortDescription: "Network security with VPN and protection features.",
      description:
        "Firewall solution sized to your company: VPN, filtering, monitoring.\nWe can install and configure on-site.",
      imageUrl:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Dahua CCTV Kit",
      category: "Security Systems",
      shortDescription: "Cameras + recorder for office surveillance.",
      description:
        "CCTV kit for business surveillance.\nWe provide installation, cabling and remote viewing setup.",
      imageUrl:
        "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Cisco Switch",
      category: "Networking",
      shortDescription: "Managed switching for reliable networks.",
      description:
        "Business switch for office networks.\nWe propose the right port count, PoE needs, and setup.",
      imageUrl:
        "https://images.unsplash.com/photo-1551703599-6b3e8379aa8f?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Ubiquiti UniFi Access Point",
      category: "Networking",
      shortDescription: "Wi‑Fi coverage with centralized management.",
      description:
        "Wi‑Fi access point ideal for offices.\nWe do site survey (on request) and installation.",
      imageUrl:
        "https://images.unsplash.com/photo-1595941069915-4ebc5197c14a?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Ergonomic Office Chair",
      category: "Office Furniture",
      shortDescription: "Comfortable seating for long workdays.",
      description:
        "Ergonomic chair with adjustable support.\nAsk for models, colors and quantities.",
      imageUrl:
        "https://images.unsplash.com/photo-1582582429416-96951a11c3a2?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Office Desk (Workstation)",
      category: "Office Furniture",
      shortDescription: "Modern desk setups for teams.",
      description:
        "Workstation desks for open spaces or private offices.\nWe can propose layouts and delivery options.",
      imageUrl:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Office Supplies Bundle",
      category: "Office Supplies",
      shortDescription: "Essentials for daily operations.",
      description:
        "Consumables, paper, ink/toner and daily essentials.\nTell us your list and we’ll quote quickly.",
      imageUrl:
        "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  let createdProducts = 0;
  let skippedProducts = 0;
  for (const p of seedProducts) {
    const slug = slugify(p.name);
    if (existingProductSlugs.has(slug)) {
      skippedProducts++;
      continue;
    }
    await createProduct({
      name: p.name,
      slug,
      category: p.category,
      quantity: 10,
      price: null,
      shortDescription: p.shortDescription,
      description: p.description,
      imageUrl: p.imageUrl
    });
    existingProductSlugs.add(slug);
    createdProducts++;
  }

  return {
    created: { categories: createdCategories, products: createdProducts, services: createdServices },
    skipped: { categories: skippedCategories, products: skippedProducts, services: skippedServices }
  };
}
