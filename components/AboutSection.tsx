export default function AboutSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          About Diaspora Express
        </h2>

        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p className="text-lg">
            We created Diaspora Express to help Nigerians abroad handle
            everything they need back home — without worrying about trust or
            distance. We understand the unique challenges of managing affairs
            from afar and the importance of having trusted hands and eyes on the
            ground.
          </p>

          <p>
            Our mission is to be your complete solution for everything Nigeria.
            From verified business investments to project monitoring, errands,
            and personal assistance — we provide transparency, security, and
            peace of mind through our network of verified agents and
            comprehensive services.
          </p>

          <p>
            Whether you need to invest in a business, monitor a construction
            project, verify documents, or handle personal errands, we ensure
            everything is done professionally, transparently, and with your
            complete peace of mind.
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="bg-linear-to-br from-[#0E7A0D] to-[#E8B23A] rounded-2xl p-8 text-white">
          <div className="text-center">
            <div className="text-6xl mb-6">🇳🇬</div>
            <h3 className="text-2xl font-bold mb-4">
              Connecting Nigeria to the World
            </h3>
            <p className="text-lg opacity-90">
              We're proud to be part of Nigeria's growth story, helping our
              diaspora community handle everything they need back home while
              contributing to the nation's development.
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
