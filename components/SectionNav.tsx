"use client";

import { useEffect, useState } from "react";

/** A slim bar that follows the reader and marks the section on screen. */
export default function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <nav className="ov-nav" aria-label="On this page">
      <ul className="container-wide">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined}>{i.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
