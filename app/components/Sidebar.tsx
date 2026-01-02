"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../lib/cn";
import { inter } from "../fonts";
import { SIDEBAR_NAV } from "../config/sidebar";
import { sidebarStyles } from "../styles/sidebarStyles";

export const Sidebar = () => {
  const pathname = usePathname();

  const { root, header, nav } = sidebarStyles;

  return (
    <aside className={root.base}>
      <header className={header.base}>
        <h1 className={cn(header.logo.base, inter.className)}>
          <span>SINKING</span>
          <span className={header.logo.dot} />
          <span>FUND</span>
        </h1>
      </header>

      <nav className={nav.base}>
        <ul className={nav.ul}>
          {SIDEBAR_NAV.map((item, index) => (
            <li key={index} className={nav.li}>
              <Link
                href={item.href}
                className={cn(
                  nav.link.base,
                  pathname === item.href
                    ? nav.link.state.active
                    : nav.link.state.default
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
