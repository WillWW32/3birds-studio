import Image from "next/image";
import Link from "next/link";
import {
  STUDIO_PHONE,
  STUDIO_PHONE_TEL,
  DENISE_PHONE,
  DENISE_PHONE_TEL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
} from "@/lib/constants";

/**
 * Real Google review screenshots Jesse provided. Sit above the black
 * footer on a light background so they read as their own zone. Stored
 * at public/images/reviews/*.png. Tagged with the reviewer's first name
 * so the alt text is a real attribution rather than generic boilerplate.
 */
const REVIEWS = [
  { src: "/images/reviews/nancy.png", name: "Nancy", w: 1335, h: 539 },
  { src: "/images/reviews/nina.png", name: "Nina", w: 1329, h: 582 },
  { src: "/images/reviews/ranae.png", name: "Ranae", w: 1348, h: 457 },
  { src: "/images/reviews/septa.png", name: "Septa", w: 1372, h: 466 },
] as const;

/**
 * Minimal footer with social-proof strips above it.
 *
 * - FB Page Plugin iframe: appears just above the reviews on a light
 *   background. Loads lazily so it doesn't block initial paint.
 * - Reviews strip: 4 real Google review screenshots, 2-up on desktop,
 *   single column on mobile. Replaces the old single-screenshot
 *   swappable image.
 * - Black footer: Denise phone + FB/IG icons + legal sub-row. Pure
 *   black background, white, gold accent. Privacy + Terms + phone are
 *   kept here because Telnyx + Twilio 10DLC campaign approval requires
 *   them on every page referenced by the campaign.
 */
export default function Footer() {
  return (
    <footer>
      {/* Facebook social-proof strip (above the black footer) */}
      <section
        aria-label="3 Birds Studio on Facebook"
        className="bg-white border-t border-gray-100"
      >
        <div className="max-w-5xl mx-auto px-6 py-6 flex justify-center">
          <div className="w-full max-w-[340px]">
            <iframe
              src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2F3birdsportraitstudio%2F&tabs&width=340&height=154&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=true&appId=592999424123664"
              width={340}
              height={154}
              loading="lazy"
              allow="encrypted-media"
              title="3 Birds Studio on Facebook"
              className="w-full"
              style={{ border: "none", overflow: "hidden", maxWidth: "100%" }}
            />
          </div>
        </div>
      </section>

      {/* Real Google review screenshots, above the black footer */}
      <section
        aria-label="Recent client reviews"
        className="bg-gray-50 border-t border-gray-100"
      >
        <div className="max-w-5xl mx-auto px-6 py-12">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-8">
            What Our Clients Say
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REVIEWS.map((r) => (
              <div
                key={r.src}
                className="rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm"
              >
                <Image
                  src={r.src}
                  alt={`Google review from ${r.name} for 3 Birds Studio`}
                  width={r.w}
                  height={r.h}
                  className="w-full h-auto"
                  sizes="(min-width: 768px) 480px, 100vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Black compact footer */}
      <div className="bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-7">
        {/* Main row: Denise + social */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">
              Talk to Denise
            </span>
            <a
              href={DENISE_PHONE_TEL}
              className="font-display text-lg text-gold hover:brightness-110 transition"
            >
              {DENISE_PHONE}
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="3 Birds Studio on Facebook"
              className="text-white/60 hover:text-gold transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="3 Birds Studio on Instagram"
              className="text-white/60 hover:text-gold transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Compliance / legal row */}
        <div className="mt-5 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/40">
          <p>
            &copy; {new Date().getFullYear()} 3 Birds Studio
            <span aria-hidden="true"> &middot; </span>
            <a
              href="https://www.divineparadox.org/websites"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              Design by Divine Paradox
            </a>
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/faq"
              className="hover:text-gold transition-colors"
            >
              FAQ
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link
              href="/privacy"
              className="hover:text-gold transition-colors"
            >
              Privacy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link
              href="/terms-and-conditions"
              className="hover:text-gold transition-colors"
            >
              Terms
            </Link>
            <span aria-hidden="true">&middot;</span>
            <a
              href={STUDIO_PHONE_TEL}
              className="hover:text-gold transition-colors"
            >
              {STUDIO_PHONE}
            </a>
          </div>
        </div>
      </div>
        <div style={{ textAlign: "center", padding: "14px 16px" }}>
          <a
            href="https://www.bigstarfish.com"
            target="_blank"
            rel="noopener"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              font: "500 12px/1 system-ui,-apple-system,sans-serif",
              color: "inherit",
              opacity: 0.7,
              textDecoration: "none",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://www.bigstarfish.com/brand/starfish-coral.svg"
              alt=""
              width={14}
              height={14}
              style={{ display: "block" }}
            />
            Powered by BigStarfish
          </a>
        </div>
      </div>
    </footer>
  );
}
