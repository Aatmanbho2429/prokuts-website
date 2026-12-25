"use client";

import { useEffect, useState } from "react";
import { services } from "@/services";
import s from "./service-bar.module.css";

/** The page as a timeline: one clip per service, with the one on screen lit up. */
export function ServiceBar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    services.forEach(({ id }) => observer.observe(document.getElementById(id)!));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={s.bar} aria-label="Services on this page">
      {services.map(({ id, name }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
          <span>{name}</span>
        </a>
      ))}
    </nav>
  );
}
