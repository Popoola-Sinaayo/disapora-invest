import { BOOKING_LINK } from "@/lib/constants";

export default function Services() {
  const services = [
    {
      title: "Project Monitoring",
      description: "Our verified agents provide regular photo and video updates of your investment projects, ensuring transparency and peace of mind.",
      icon: (
        <svg className="h-12 w-12 text-[#0E7A0D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: "Errand & Verification",
      description: "We handle all your local errands, from property inspections to document verification, saving you time and ensuring accuracy.",
      icon: (
        <svg className="h-12 w-12 text-[#0E7A0D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Business Setup Assistance",
      description: "Complete support for setting up your business in Nigeria, from registration to finding the right partners and locations.",
      icon: (
        <svg className="h-12 w-12 text-[#0E7A0D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    }
  ];

  return (
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Our Services
      </h2>
      <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
        Comprehensive support to make your Nigerian investment journey seamless
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col h-full">
            <div className="flex justify-center mb-6">
              {service.icon}
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {service.title}
            </h3>
            
            <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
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
                <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
