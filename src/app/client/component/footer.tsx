import Link from "next/link";
import React from "react";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Find a studio", href: "/client/explore" },
      { label: "Studio dashboard", href: "/admin/login" },
    ],
  },
  {
    title: "Source code",
    links: [
      { label: "Frontend (Next.js)", href: "https://github.com/genielok/bloombook-web" },
      { label: "Backend API (FastAPI)", href: "https://github.com/genielok/bloombook-backend" },
    ],
  },
];

export const FooterComponent = () => {
  return (
    <footer className="border-t border-bloom-border bg-bloom-soft">
      <div className="bloom-container pb-10 pt-14">
        <div className="grid gap-10 border-b border-bloom-border pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="m-0 font-display text-[24px]">
              Bloombook <span className="text-bloom-accent">❋</span>
            </p>
            <p className="mt-[14px] max-w-[260px] text-[14px] leading-[1.6] text-bloom-subtle">
              Booking &amp; management for independent beauty studios across
              Europe.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <p className="m-0 mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-bloom-accent-dark">
                {column.title}
              </p>
              <div className="flex flex-col gap-[11px] text-[14px] text-bloom-muted">
                {column.links.map((link) =>
                  link.href.startsWith("http") ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-bloom-text"
                    >
                      {link.label} ↗
                    </a>
                  ) : (
                    <Link key={link.label} href={link.href} className="hover:text-bloom-text">
                      {link.label}
                    </Link>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="pt-6">
          <span className="text-[13px] text-bloom-subtle">
            © 2026 Bloombook · A portfolio project with sample data.
          </span>
        </div>
      </div>
    </footer>
  );
};
