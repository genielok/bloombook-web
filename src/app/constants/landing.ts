export const DEMO_ADMIN_EMAIL = "demo.admin@bloombook.app";
export const DEMO_ADMIN_PASSWORD = "BloomBookDemo2026!";

export const categories = ["Hair", "Nails", "Massage", "Spa", "Barber", "Makeup"];

export const features = [
  {
    title: "Real-time availability",
    description:
      "Clients see a 7-day slot grid built from your opening hours, service durations, studio capacity and existing bookings — so double bookings can't happen.",
  },
  {
    title: "Calendar & bookings",
    description:
      "A weekly calendar and a searchable bookings list. Filter by staff or status, assign team members, reschedule and add internal notes.",
  },
  {
    title: "Dashboard & revenue",
    description:
      "Today's schedule, upcoming and completed bookings, and a rolling 7-day revenue chart — the numbers that matter, at a glance.",
  },
];

export const extraFeatures = [
  "Guest booking — no account needed",
  "Booking reference & self-service reschedule",
  "Email confirmations",
  "Service catalog with on/off switch",
  "Staff management with history kept",
  "Weekly opening hours & capacity",
];

export const steps = [
  {
    number: "1",
    title: "Create your studio",
    description: "Register as a studio owner and add your address, category and contact details.",
  },
  {
    number: "2",
    title: "Add services, staff and hours",
    description: "Set prices and durations, invite your team, and define when you're open and how many clients you can take at once.",
  },
  {
    number: "3",
    title: "Take bookings",
    description: "Clients find you on the explore page and book a free slot in a few clicks. You manage everything from the dashboard.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "€0",
    description: "For a solo studio.",
    features: ["1 staff member", "Online booking page", "Email confirmations", "Weekly calendar"],
    highlighted: false,
  },
  {
    name: "Studio",
    price: "€29",
    description: "For a growing team.",
    features: ["Up to 5 staff members", "Unlimited bookings", "Revenue dashboard", "Staff assignment", "Internal booking notes"],
    highlighted: true,
  },
  {
    name: "Salon",
    price: "€59",
    description: "For larger salons.",
    features: ["Unlimited staff", "Everything in Studio", "Higher booking capacity", "Priority email support"],
    highlighted: false,
  },
];
