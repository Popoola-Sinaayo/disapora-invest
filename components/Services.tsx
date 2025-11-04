import { BOOKING_LINK } from "@/lib/constants";

export default function Services() {
  const services = [
    {
      title: "Verified Business Investments",
      description:
        "Discover and invest in verified opportunities across Nigeria. Our team thoroughly vets every opportunity before presenting it to you.",
      icon: (
        <svg
          className="h-12 w-12 text-[#0E7A0D]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      title: "Project Monitoring",
      description:
        "Real-time updates on your projects with photos, videos, and detailed reports. Our on-ground agents monitor everything while you're abroad.",
      icon: (
        <svg
          className="h-12 w-12 text-[#0E7A0D]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Errands & Personal Assistance",
      description:
        "From property inspections to document verification, bill payments, and personal tasks — we handle everything you need done in Nigeria.",
      icon: (
        <svg
          className="h-12 w-12 text-[#0E7A0D]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Everything You Need Back Home
      </h2>
      <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
        From business investments to personal tasks — we're your complete
        solution for handling everything in Nigeria
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col h-full"
          >
            <div className="flex justify-center mb-6">{service.icon}</div>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {service.title}
            </h3>

            <p className="text-gray-600 mb-6 leading-relaxed grow">
              {service.description}
            </p>

            <div className="mt-auto">
              <a
                href={BOOKING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-[#0E7A0D] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#0a5a09] transition-colors duration-200 w-full justify-center"
              >
                Book Now
                <svg
                  className="ml-2 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
