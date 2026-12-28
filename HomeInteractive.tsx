"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { faqs, spotlightFeatured } from "@/lib/data";

const banners = [
  { title: "Seasonal edits, clearer prices", text: "Compare spotlight deals before you check out.", tone: "linear-gradient(120deg,#5d53eb,#2a2478)" },
  { title: "Home office refresh", text: "Desks, lighting, and everyday upgrades in one place.", tone: "linear-gradient(120deg,#1d4ed8,#93c5fd)" },
];

export function BannerSlider() {
  const [index, setIndex] = useState(0);
  const banner = banners[index];
  return (
    <section className="banner-slider" aria-roledescription="carousel" aria-label="Featured banners">
      <div className="banner-slide" style={{ background: banner.tone }}>
        <div>
          <h2>{banner.title}</h2>
          <p>{banner.text}</p>
        </div>
      </div>
      <div className="banner-dots">
        {banners.map((item, i) => (
          <button
            key={item.title}
            type="button"
            className={i === index ? "active" : ""}
            aria-label={`Show banner ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}

export function SpotlightSlider() {
  const [index, setIndex] = useState(0);
  const deal = spotlightFeatured[index];
  return (
    <div className="deal-slider">
      <Link href={deal.href} style={{ textDecoration: "none", color: "inherit" }}>
        <div className="deal-art" style={{ background: deal.tone }}>{deal.label}</div>
        <div className="deal-title">{deal.title}</div>
        <div className="prices">
          <div className="sale-price">{deal.salePrice}</div>
          <div className="reg-price">{deal.regularPrice}</div>
        </div>
        {deal.sale && (
          <div className="sale-txt">
            Sale Up To <b>{deal.sale}</b>
          </div>
        )}
      </Link>
      <div className="slider-nav">
        {spotlightFeatured.map((item, i) => (
          <button
            key={item.title}
            type="button"
            className={i === index ? "active" : ""}
            aria-label={`Show deal ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

export function FaqList() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <h2 className="faq-title">Frequently Asked Questions (FAQs)</h2>
      {faqs.map((faq, index) => (
        <button key={faq.q} type="button" className="faq-item" onClick={() => setOpen(index)} aria-expanded={open === index}>
          <div className="faq-q">
            <span>{faq.q}</span>
            <span>{open === index ? "▴" : "▾"}</span>
          </div>
          {open === index && <p className="faq-a">{faq.a}</p>}
        </button>
      ))}
    </div>
  );
}

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("ok");
  }

  return (
    <div className="newsletter">
      <h2>Subscribe to our weekly newsletter!</h2>
      <p>Get coupons from your favorite retailers sent to your inbox at the beginning of every week. You can cancel anytime.</p>
      <form onSubmit={onSubmit}>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          aria-label="Email address"
        />
        <button type="submit">Subscribe</button>
      </form>
      {status === "ok" && <p className="form-note">You are on the list. This demo stores nothing on a server.</p>}
      {status === "error" && <p className="form-note">Enter a valid email address.</p>}
    </div>
  );
}
