"use client";

import { useEffect, useMemo, useState } from "react";
import type { Offer, Store } from "@/lib/types";
import { StoreMark } from "./StoreMark";

export function StoreOffers({ store }: { store: Store }) {
  const [tab, setTab] = useState<"all" | "code" | "deal">("all");
  const [active, setActive] = useState<Offer | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!active) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const visible = useMemo(
    () => store.offers.filter((offer) => tab === "all" || offer.type === tab),
    [store.offers, tab],
  );

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Offer filters">
        {[
          ["all", "All Offers"],
          ["code", "Codes"],
          ["deal", "Deals"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "active" : ""}
            onClick={() => setTab(id as typeof tab)}
          >
            {label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className="empty-state">No offers in this filter right now.</div>
      ) : (
        visible.map((offer) => (
          <article className="offer" key={offer.id}>
            {offer.topDeal && <div className="top-deal">Top Deal</div>}
            <div className="offer-logo">
              <StoreMark name={store.name} color={store.color} accent={store.accent} />
            </div>
            <div style={{ flex: 1 }}>
              <h3>{offer.title}</h3>
              <div className="offer-meta">
                <span>Ends in {offer.endsInDays} days</span>
                <span>{offer.views} views</span>
                <span>{offer.verified ? "Verified" : "Pending"}</span>
              </div>
            </div>
            <button
              type="button"
              className="st-btn"
              onClick={() => {
                setCopied(false);
                setActive(offer);
              }}
            >
              {offer.type === "code" ? "Show Code" : "Get Deal"}
            </button>
          </article>
        ))
      )}
      {active && (
        <div className="popup-backdrop" role="presentation" onClick={() => setActive(null)}>
          <div
            className="popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="offer-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="popup-head">
              <div className="popup-info">
                <div style={{ width: 72 }}>
                  <StoreMark name={store.name} color={store.color} accent={store.accent} />
                </div>
                <h2 id="offer-title">{active.title}</h2>
              </div>
              <button className="close-x" type="button" aria-label="Close" onClick={() => setActive(null)}>
                ×
              </button>
            </div>
            <div className="popup-body">
              <p>
                {active.type === "code"
                  ? `Copy and paste the code into the ${store.name} shopping cart. These are sample codes for this demo.`
                  : `No code is needed for this sample deal. Open ${store.name} and apply the offer at checkout.`}
              </p>
              <div className="code-row">
                <span>{active.code}</span>
                {active.type === "code" && (
                  <button type="button" onClick={() => copyCode(active.code)}>
                    {copied ? "Copied" : "Copy"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
