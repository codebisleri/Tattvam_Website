"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  ["Ayurveda", "/ayurveda"], ["Tattvam", "/why-tattvam"], ["Panchakarma", "/panchakarma"],
  ["Pranic Healing", "/pranic-healing"], ["Conscious Living", "/conscious-living"],
  ["Services", "/services"], ["Founders", "/founders"], ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header"><div className="nav-shell">
    <Link className="brand" href="/" aria-label="Tattvam Health Care home"><span className="brand-mark">T</span><span><strong>TATTVAM</strong><small>HEALTH CARE</small></span></Link>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    <nav className={open ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
      {nav.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="nav-cta" href="/contact" onClick={() => setOpen(false)}>Book Consultation</Link>
    </nav>
  </div></header>;
}
