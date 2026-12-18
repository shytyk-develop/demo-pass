"use client";

import { useState } from "react";
import { headerButton, navigation, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header" data-open={open}>
      <div className="header-row">
        <a className="brand" href="#top">
          {site.name}
        </a>
        <nav id="menu" aria-label="Main">
          {navigation.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <button className="menu-button" type="button" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </button>
        <a className="button button-small" href={headerButton.href}>
          {headerButton.label}
        </a>
      </div>
    </header>
  );
}
