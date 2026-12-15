import type { Metadata } from "next";
import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";
import { DEALERSHIPS } from "@/lib/constants";
import { getSwappableImage } from "@/lib/voucher-image";

export const metadata: Metadata = {
  title: "Claim Your $1,500 Portrait Session | Lithia Toyota",
  description:
    "Congratulations! Redeem your $1,500 gift certificate for a professional portrait session at 3 Birds Studio in Missoula, Montana.",
  alternates: { canonical: "/lithia" },
  openGraph: {
    url: "/lithia",
    images: [
      {
        url: "/images/voucher-lithia.jpg",
        width: 1050,
        height: 758,
        alt: "Lithia Toyota gift certificate portrait session - 3 Birds Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/voucher-lithia.jpg"],
  },
};

// Re-check Vercel Blob every 60s so admin uploads propagate quickly.
export const revalidate = 60;

const dealer = DEALERSHIPS.lithia;

export default async function LithiaPage() {
  const voucher = await getSwappableImage("voucher-lithia");

  return (
    <div className="min-h-screen bg-white serif-page">
      {/* One column on phones; two side by side from md up, so the
          registration form sits above the fold beside the certificate. */}
      <div className="max-w-5xl mx-auto px-5 md:px-8 pt-5 md:pt-6 md:grid md:grid-cols-2 md:gap-10 md:items-start">
        <div>
          {/* Logo */}
          <div className="pb-2 md:pb-4 flex justify-center">
            <Image
              src="/images/logo-black.png"
              alt="3 Birds Studio"
              width={80}
              height={94}
              className="h-12 md:h-16 w-auto"
              priority
            />
          </div>

          {/* Headline */}
          <div className="text-center mb-4 md:mb-6">
            <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-400 mb-2">
              {dealer.name}
            </p>
            <h1 className="font-display text-[1.75rem] md:text-4xl font-bold text-black mb-2 leading-tight">
              Congrats on Your New Vehicle!
            </h1>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              {dealer.name} has gifted their best clients a beautiful thank you
              gift.
            </p>
          </div>

          {/* Gift Certificate hero (swappable via /admin/images) */}
          <div className="mb-4 md:mb-6 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={voucher.src}
              alt="$1,500 gift certificate for a portrait session at 3 Birds Studio"
              width={1050}
              height={758}
              className="w-full h-auto"
              sizes="(max-width: 767px) 100vw, 480px"
              priority
              unoptimized={voucher.fromBlob}
            />
          </div>

          {/* Urgency copy */}
          <div className="text-center mb-6 md:mb-0">
            <p className="text-[1.375rem] md:text-xl text-gray-800 italic font-semibold leading-snug mb-1 md:mb-2">
              Your $1,500 gift certificate must be validated within 7 days of
              receipt.
            </p>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Once registered, you can then schedule the session within 6 months.
            </p>
          </div>
        </div>

        {/* Registration */}
        <div className="md:rounded-2xl md:border md:border-gray-100 md:shadow-lg md:p-5 md:bg-white">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-black italic">
              Register Your Gift Certificate Below
            </h2>
          </div>

          <LeadForm
            campaign={dealer.campaign}
            source={dealer.source}
            buttonText="Register Certificate"
            certificate
          />

          {/* Trust line */}
          <p className="text-center text-xs text-gray-400 mt-5">
            We will not spam you or share your info.
          </p>
        </div>
      </div>

      <div className="pb-20" />
      <Footer />
    </div>
  );
}
