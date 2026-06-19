import { useRef } from "react";
import dashboard from "../assets/desktop.png";
import useScrollProgress from "../hooks/useScrollProgress";

/* helper */
function mapRange(p, start, end, from, to) {
  if (p <= start) return from;
  if (p >= end) return to;
  const t = (p - start) / (end - start);
  return from + (to - from) * t;
}

export default function FeatureCardsSection() {
  const sectionRef = useRef(null);
  const progress = useScrollProgress(sectionRef, { start: 0.1, end: 0.95 });

  /* LEFT CARD (comes first) */
  const leftY = mapRange(progress, 0.05, 0.45, 160, 0);
  const leftOpacity = mapRange(progress, 0.05, 0.25, 0, 1);

  /* RIGHT CARD (slightly delayed) */
  const rightY = mapRange(progress, 0.18, 0.60, 160, 0);
  const rightOpacity = mapRange(progress, 0.18, 0.38, 0, 1);

  return (
    <section
      ref={sectionRef}
      className="relative h-[220vh] bg-gradient-to-b from-[#9b5c93] to-[#3a5da8]"
    >
      {/* sticky viewport */}
      <div className="sticky top-0 min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 w-full">

          {/* LEFT CARD */}
          <div
            style={{
              transform: `translateY(${leftY}px)`,
              opacity: leftOpacity
            }}
            className="bg-[#f3f4f7] rounded-[40px] p-12 flex flex-col justify-between min-h-[520px] will-change-transform transition-transform duration-75"
          >
            {/* Top content */}
            <div>
              <div className="text-4xl mb-6">💙</div>

              <h3 className="text-4xl font-semibold text-gray-900 leading-tight">
                Signals help you
                <br />
                work through
                <br />
                what's important.
              </h3>
            </div>

            {/* Bottom small box */}
            <div className="bg-purple-200/60 rounded-2xl p-5 w-fit">
              <p className="font-semibold mb-3">🔮 Signals</p>

              <div className="space-y-2 text-gray-700">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Safeguarding - this patient is a fostered child
                </label>

                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Medical - this patient has repeat medications
                </label>
              </div>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div
            style={{
              transform: `translateY(${rightY}px)`,
              opacity: rightOpacity
            }}
            className="bg-[#f3f4f7] rounded-[40px] p-12 min-h-[520px] flex flex-col justify-between will-change-transform transition-transform duration-75"
          >
            {/* Top */}
            <div>
              <div className="text-4xl mb-6">🖥️</div>

              <h3 className="text-4xl font-semibold text-gray-900 leading-tight">
                One place to
                <br />
                manage
                <br />
                registrations.
              </h3>
            </div>

            {/* Bottom image */}
            <div className="mt-10 flex justify-center">
              <img
                src={dashboard}
                alt="dashboard"
                className="rounded-xl shadow-xl w-[420px]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
