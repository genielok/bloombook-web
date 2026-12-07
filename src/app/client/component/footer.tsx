import Link from "next/link";
import React from "react";

const links = [
  { label: "Find a studio", href: "/client/explore" },
  { label: "Studio dashboard", href: "/admin/login" },
  { label: "Source code", href: "https://github.com/genielok/bloombook-web" },
];

export const FooterComponent = () => {
  return (
    <footer className="border-t border-bloom-border bg-bloom-soft">
      <div className="bloom-container flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="m-0 font-display text-[24px]">
            Bloombook <span className="text-bloom-accent">❋</span>
          </p>
          <p className="mt-3 text-[14px] text-bloom-subtle">
            A demo project by{" "}
            <a
              href="https://github.com/genielok"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-bloom-text underline-offset-4 hover:underline"
            >
              Genie Guo
            </a>{" "}
            · © 2026
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-7 gap-y-3 text-[14px] text-bloom-muted">
          {links.map((link) =>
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
        </nav>
      </div>
    </footer>
  );
};
