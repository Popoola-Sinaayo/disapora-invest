/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { BOOKING_LINK } from "@/lib/constants";

export default function Hero() {
  const handleBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    <section
      id="home"
      className="pt-16 bg-linear-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-linear-to-r from-[#0E7A0D]/5 to-[#E8B23A]/5"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-[#0E7A0D]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#E8B23A]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center bg-[#0E7A0D]/10 text-[#0E7A0D] px-4 py-2 rounded-full text-sm font-medium mb-8">
            🇳🇬 Trusted by Nigerians Worldwide
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Your Trusted{" "}
            <span className="bg-linear-to-r from-[#0E7A0D] to-[#E8B23A] bg-clip-text text-transparent">
              Hands & Eyes
            </span>
            <br />
            in Nigeria
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Handle everything you need back home — from verified business
            investments to project monitoring, errands, and personal assistance.
            Get things done without worrying about trust or distance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              href={BOOKING_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBookingClick}
              className="group bg-[#E8B23A] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#d4a02e] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center"
            >
              <span>Book a Consultation</span>
              <svg
                className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-500">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
              <svg
                className="h-5 w-5 text-[#0E7A0D]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">Verified Services</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
              <svg
                className="h-5 w-5 text-[#0E7A0D]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">On-Ground Support</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
              <svg
                className="h-5 w-5 text-[#0E7A0D]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">24/7 Communication</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
