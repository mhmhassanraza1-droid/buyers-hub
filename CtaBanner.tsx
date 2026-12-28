import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="cta-sec">
      <div className="site-wrap cta-inner">
        <div>
          <h2>Flat 25% OFF</h2>
          <h3>Limited Time Offer! Don&apos;t Miss Out!</h3>
          <Link className="gold-btn" href="/stores" style={{ marginTop: 20 }}>
            View Stores
          </Link>
        </div>
        <div className="cta-art">25% OFF</div>
      </div>
    </section>
  );
}
