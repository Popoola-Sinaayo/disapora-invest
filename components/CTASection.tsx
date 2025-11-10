/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { BOOKING_LINK } from "@/lib/constants";

export default function CTASection() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (
      typeof window !== "undefined" &&
      (window as any).gtag_report_conversion
    ) {
      (window as any).gtag_report_conversion(BOOKING_LINK);
    } else {
      window.open(BOOKING_LINK, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="bg-linear-to-r from-[#0E7A0D] to-[#0a5a09] rounded-3xl p-12 text-center text-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Ready to Get Things Done Back Home?
      </h2>

      <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
        Join thousands of Nigerians abroad who trust us to handle everything in
        Nigeria. Book a free consultation to see how we can help you today.
      </p>

      <div className="flex justify-center items-center">
        <a
          href={BOOKING_LINK}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="bg-[#E8B23A] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#d4a02e] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Book a Consultation
        </a>
      </div>

      <div className="mt-8 flex flex-wrap justify-center items-center gap-8 text-sm opacity-80">
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          Free Consultation
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          No Obligation
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          Expert Guidance
        </div>
      </div>
    </div>
  );
}
