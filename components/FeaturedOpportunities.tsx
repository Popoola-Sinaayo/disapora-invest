export default function FeaturedOpportunities() {
  return (
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Investment Opportunities
      </h2>
      <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
        Verified investment opportunities across Nigeria&apos;s most promising
        sectors
      </p>

      <div className="bg-linear-to-br from-gray-50 to-white rounded-3xl p-8 md:p-16 border border-gray-200">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-6">🚀</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Coming Soon</h3>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We&apos;re curating the best investment opportunities across
            Nigeria. Be the first to know when we launch our verified
            opportunities platform.
          </p>

          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
            <h4 className="font-semibold text-gray-900 mb-3">
              Get Early Access
            </h4>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0E7A0D] focus:border-transparent text-base"
              />
              <button className="bg-[#0E7A0D] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#0a5a09] transition-colors duration-200 whitespace-nowrap">
                Notify Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
