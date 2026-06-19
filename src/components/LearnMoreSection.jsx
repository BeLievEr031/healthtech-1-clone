import phones from "../assets/phone1.avif";

export default function LearnMoreSection() {
  return (
    <section className="bg-[#f5f6f8] py-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-center text-5xl md:text-6xl font-semibold text-gray-900 mb-20">
          Learn more.
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* LEFT BIG CARD */}
          <div className="bg-[#e6d6e8] rounded-[32px] p-10 flex flex-col justify-between min-h-[520px]">

            <div>
              <h3 className="text-3xl md:text-4xl font-semibold text-gray-900">
                Automated <br /> Registrations ⚡
              </h3>

              <p className="mt-4 text-gray-700 font-medium">
                Explore ↗
              </p>
            </div>

            <div className="flex justify-center mt-10">
              <img
                src={phones}
                alt="phones"
                className="w-[280px] md:w-[340px] drop-shadow-2xl"
              />
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-8">

            {/* TOP RIGHT CARD */}
            <div className="bg-[#e9dfbf] rounded-[32px] p-10 min-h-[240px] flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-semibold text-gray-900">
                Stories of Success ⭐
              </h3>

              <p className="mt-4 text-gray-700 font-medium">
                See case studies ↗
              </p>
            </div>

            {/* BOTTOM RIGHT CARD */}
            <div className="bg-[#cfdbea] rounded-[32px] p-10 min-h-[240px] flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-semibold text-gray-900">
                What your colleagues say 💬
              </h3>

              <p className="mt-4 text-gray-700 font-medium">
                Read testimonials ↗
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
