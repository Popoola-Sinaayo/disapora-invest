export default function TrustSection() {
  const trustPoints = [
    "Verified on-ground agents with proven track records",
    "Transparent progress reports with photos and videos",
    "Secure communication and regular updates",
    "Trusted by thousands of Nigerians abroad"
  ];


  return (
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Built on Trust and Transparency
      </h2>
      <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
        Your peace of mind is our top priority — trust and transparency in
        everything we do
      </p>

      {/* Trust Points */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {trustPoints.map((point, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="shrink-0">
              <svg
                className="h-6 w-6 text-[#0E7A0D]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-gray-700 font-medium">{point}</p>
          </div>
        ))}
      </div>

      {/* Coming Soon Section */}
      <div className="bg-linear-to-br from-gray-50 to-white rounded-3xl p-16 border border-gray-200">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-6">💬</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Client Testimonials
          </h3>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Hear from our satisfied clients about their investment journey with
            us. Real stories from real people building wealth back home.
          </p>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-center mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 text-[#E8B23A]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <p className="text-gray-500 italic text-center">
              "Coming Soon - Real testimonials from our growing community"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
