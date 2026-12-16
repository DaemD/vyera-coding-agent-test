"use client";

import Link from "next/link";
import { useState } from "react";
import { SocialLinks } from "./SocialLinks";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link href="/" className="logo">Northgate Guarding</Link>
      <nav className={open ? "nav open" : "nav"}>
        <div className="dropdown">
          <Link href="/security-guarding">Services</Link>
          <div className="dropdown-menu">
            <Link href="/security-guarding">Manned guarding</Link>
            <Link href="/security-guarding">Mobile patrols</Link>
            <Link href="/security-guarding">Key holding</Link>
          </div>
        </div>
        <Link href="/pricing">Pricing</Link>
        <Link href="/about">About</Link>
        <Link href="/about" className="btn btn-small">Get a quote</Link>
      </nav>
      <SocialLinks className="header-social" />
      <button className="menu-btn" type="button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <svg width="22" height="22" viewBox="0 0 20 20"><path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
    </header>
  );
}
