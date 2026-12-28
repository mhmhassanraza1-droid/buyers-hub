"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { searchSite } from "@/lib/data";
import { Logo } from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categories" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact-us", label: "Contact Us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const results = useMemo(() => searchSite(query), [query]);
  const showResults = query.trim().length > 0;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    setMenuOpen(false);
    setQuery("");
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="site-header">
      <div className="site-wrap">
        <div className="head-top">
          <Link href="/" className="logo-link" aria-label="Pro Buyers Hub home">
            <Logo />
          </Link>
          <nav aria-label="Primary">
            <ul className="nav-links">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-actions">
            <button className="icon-btn" type="button" aria-label="Open search" onClick={() => setSearchOpen((v) => !v)}>
              ⌕
            </button>
            <button className="icon-btn" type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              ☰
            </button>
          </div>
        </div>
        <div className="head-bottom">
          <h1 className="head-heading">Smart Reviews for Smarter Buys</h1>
          <div className="search-wrap" style={searchOpen ? { display: "block", width: "100%" } : undefined}>
            <form className="search-form" onSubmit={onSubmit} role="search">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search"
                aria-label="Search stores and blogs"
              />
              <button type="submit" aria-label="Submit search">
                ⌕
              </button>
            </form>
            {showResults && (
              <div className="search-results">
                <div className="title">Search results</div>
                <ul>
                  {results.stores.slice(0, 5).map((store) => (
                    <li key={store.slug}>
                      <Link href={`/store/${store.slug}`}>{store.name} coupons</Link>
                    </li>
                  ))}
                  {results.blogs.slice(0, 4).map((blog) => (
                    <li key={blog.slug}>
                      <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                    </li>
                  ))}
                  {results.stores.length + results.blogs.length === 0 && <li className="empty">No matches yet</li>}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={`mobile-panel ${menuOpen ? "open" : ""}`} hidden={!menuOpen}>
        <button className="close" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
          ×
        </button>
        <div style={{ marginTop: 24 }}>
          <Logo />
        </div>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/stores" onClick={() => setMenuOpen(false)}>
              Stores
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
