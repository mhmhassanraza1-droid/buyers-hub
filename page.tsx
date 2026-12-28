import type { Metadata } from "next";
import Link from "next/link";
import { blogCategories } from "@/lib/data";

export const metadata: Metadata = { title: "Blog Categories" };

export default function BlogCategoriesPage() {
  return (
    <section className="inside">
      <div className="site-wrap">
        <h1 className="sec-title">Blog Categories</h1>
        <div className="cat-row" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {blogCategories.map((category) => (
            <Link className="blog-cat-item" href={`/blogs/${category.slug}`} key={category.slug}>
              <div className="title">{category.name}</div>
              <div className="arrow">↗</div>
              <div className="cat-art">{category.name.split(" ")[0].slice(0, 3)}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
