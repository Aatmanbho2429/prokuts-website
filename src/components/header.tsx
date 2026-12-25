"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { site } from "@/site";
import { Lettering } from "./lettering";
import s from "./header.module.css";

const links = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();

  return (
    <header className={s.header} style={{ viewTransitionName: "site-header" }}>
      <Link href="/" className={s.logo} aria-label="ProKuts, home">
        <Lettering word="prokuts" />
      </Link>

      <nav className={s.nav} aria-label="Main">
        <div className={s.links}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <button type="button" popoverTarget="menu">
            Menu
          </button>
        </div>
        <Link href="/contact#book" className={s.book}>
          Book<span> your edit</span>
        </Link>
      </nav>

      <div id="menu" popover="auto" ref={menu} className={s.menu}>
        <button type="button" popoverTarget="menu" popoverTargetAction="hide">
          Close
        </button>
        <nav aria-label="Menu">
          <Link href="/" onClick={close}>
            Home
          </Link>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <p>
          <a href={site.whatsapp}>WhatsApp {site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </header>
  );
}
