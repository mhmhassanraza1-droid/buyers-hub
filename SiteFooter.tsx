import Link from "next/link";
import { blogs, homeCategories } from "@/lib/data";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="site-wrap footer-grid">
          <div>
            <Link href="/" className="logo-link" aria-label="Pro Buyers Hub home">
              <Logo />
            </Link>
            <div className="footer-title">Discover Products That Match Your Lifestyle</div>
            <p>
              ProBuyersHub is your destination for honest product reviews, trending brand discoveries, and lifestyle
              inspiration. We share helpful blogs, smart recommendations, and the latest finds to help you explore
              quality products with confidence.
            </p>
            <div className="socials">
              <a href="https://www.facebook.com/" aria-label="Facebook">f</a>
              <a href="https://www.instagram.com/" aria-label="Instagram">ig</a>
              <a href="https://www.tiktok.com/" aria-label="TikTok">tt</a>
            </div>
          </div>
          <div>
            <h3>Useful Links</h3>
            <ul>
              <li><Link href="/blogs">Blogs</Link></li>
              <li><Link href="/stores">Stores</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/cookies-policy">Cookies Policy</Link></li>
              <li><Link href="/imprint">Imprint</Link></li>
              <li><Link href="/affiliate-disclaimer">Affiliate Disclaimer</Link></li>
            </ul>
          </div>
          <div>
            <h3>Popular Blogs</h3>
            <ul>
              {blogs.slice(0, 7).map((blog) => (
                <li key={blog.slug}>
                  <Link href={`/blog/${blog.slug}`}>{blog.title.split(":")[0]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Categories</h3>
            <ul>
              {homeCategories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/blogs/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="copyright">© 2026 Pro Buyers Hub. All rights reserved.</div>
    </footer>
  );
}
