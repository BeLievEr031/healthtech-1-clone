import desktopImg from "../assets/desktop.png";

export default function HealthTechHero() {
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* ================= HERO ================= */}
      <section className="font-poppins max-w-6xl mx-auto px-4 pt-28 pb-24 text-center">
        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-7xl font-extrabold leading-tight tracking-tight lg:whitespace-nowrap">
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
            Unlock time for your team
          </span>
        </h2>

        <p className="mt-3 text-xl sm:text-2xl md:text-4xl font-semibold text-purple-600">
          by automating admin
        </p>

        <p className="mt-8 text-gray-600 text-base md:text-lg leading-relaxed text-center">
          <span className="block">
            Join <span className="font-semibold text-gray-900">1,400+ GP practices</span> using
          </span>
          <span className="block mt-1">
            <span className="font-semibold text-gray-900">Automated Registrations ⚡</span> and{" "}
            <span className="font-semibold text-gray-900">Automated Lab Filing 🧪</span>
          </span>
        </p>
      </section>

      {/* ================= PRODUCT PREVIEW ================= */}
      <section className="relative py-24 bg-gradient-to-b from-white to-gray-100 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <div className="relative flex justify-center">
            <img
              src={desktopImg}
              alt="dashboard"
              className="w-full max-w-xl rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-8 w-4/5 h-16 bg-white/70 blur-xl rounded-2xl"></div>
          </div>
        </div>
      </section>

    </div>
  );
}
