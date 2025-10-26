export default function AboutSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          About Diaspora Invest
        </h2>
        
        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p className="text-lg">
            We created Diaspora Invest to help Nigerians abroad confidently build and invest back home. 
            We understand the unique challenges of investing from afar and the importance of having trusted 
            partners on the ground.
          </p>
          
          <p>
            Our mission is to bridge the gap between the Nigerian diaspora and verified investment 
            opportunities in Nigeria. We provide transparency, security, and peace of mind through 
            our network of verified agents and comprehensive monitoring services.
          </p>
          
          <p>
            Whether you're looking to invest in real estate, agriculture, technology, or traditional 
            businesses, we ensure every opportunity is thoroughly vetted and every project is 
            professionally monitored.
          </p>
        </div>

      </div>

      <div className="relative">
        <div className="bg-linear-to-br from-[#0E7A0D] to-[#E8B23A] rounded-2xl p-8 text-white">
          <div className="text-center">
            <div className="text-6xl mb-6">🇳🇬</div>
            <h3 className="text-2xl font-bold mb-4">Connecting Nigeria to the World</h3>
            <p className="text-lg opacity-90">
              We're proud to be part of Nigeria's growth story, helping our diaspora community 
              contribute to the nation's development while building their own wealth.
            </p>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#E8B23A] rounded-full opacity-20"></div>
        <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#0E7A0D] rounded-full opacity-20"></div>
      </div>
    </div>
  );
}
