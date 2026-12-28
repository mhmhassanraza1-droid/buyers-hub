import Link from "next/link";

export default function NotFound() {
  return (
    <section className="inside">
      <div className="site-wrap empty-state">
        <h1>Page not found</h1>
        <p>That store, review, or category is not in the sample catalog.</p>
        <Link className="gold-btn" href="/">Back home</Link>
      </div>
    </section>
  );
}
