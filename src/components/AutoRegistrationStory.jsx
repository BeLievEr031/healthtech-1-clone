import { useRef } from "react";
import phones from "../assets/phone1.avif";
import useScrollProgress from "../hooks/useScrollProgress";

export default function AutoRegistrationSection() {
  const sectionRef = useRef(null);
  const progress = useScrollProgress(sectionRef);

  function mapRange(p, start, end, from, to) {
    if (p <= start) return from;
    if (p >= end) return to;
    const t = (p - start) / (end - start);
    return from + (to - from) * t;
  }

  /* ---------------- TITLE ---------------- */
  const titleY = mapRange(progress, 0.0, 0.25, 0, -220);
  const titleOpacity = mapRange(progress, 0.0, 0.25, 1, 0);

  /* ---------------- PARAGRAPH ---------------- */
  const textY = mapRange(progress, 0.25, 0.70, 120, -200);
  const textOpacity = mapRange(progress, 0.25, 0.45, 0, 1);
  const textFadeOut = mapRange(progress, 0.65, 0.82, 1, 0);

  /* ---------------- MORPH CARD ---------------- */
  const cardRadius = mapRange(progress, 0.82, 0.98, 0, 36);
  const cardPadding = mapRange(progress, 0.82, 0.98, 0, 34);
  const cardBg = mapRange(progress, 0.82, 0.9, 0, 1);
  const cardScale = mapRange(progress, 0.82, 0.98, 1.05, 0.92);
  const cardWidth = mapRange(progress, 0.82, 0.98, 1400, 980);

  /* ---------------- FINAL CONTENT ---------------- */
  const finalOpacity = mapRange(progress, 0.88, 1.0, 0, 1);

  

  return (
    <section
  ref={sectionRef}
  className="relative h-[300vh] bg-[linear-gradient(135deg,#f7d4e6,#e7d4ff,#f1b6d6)]"
>


      <div className="sticky top-0 h-[95vh] flex items-end justify-center">

        <div className="w-full flex justify-center">

          {/* MORPH CARD */}
          <div
            style={{
              borderRadius: `${cardRadius}px`,
              padding: `${cardPadding}px`,
              background: `rgba(255,255,255,${cardBg})`,
              transform: `scale(${cardScale})`,
              width: `${cardWidth}px`,
            }}
            className="
              grid md:grid-cols-2 gap-16
              shadow-[0_30px_80px_rgba(0,0,0,0.10)]
              transition-all duration-150 ease-out
            "
          >

            {/* LEFT — PHONE + TITLE */}
            <div className="flex justify-center items-end">
              <div className="relative w-[320px] md:w-[420px]">

                {/* BIG TITLE */}
                <h2
                  style={{
                    transform: `translateY(${titleY - 40}px)`,
                    opacity: titleOpacity,
                  }}
                  className="
                    absolute left-0 top-0
                    text-[90px] md:text-[130px]
                    font-extrabold leading-[0.9]
                    bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-400
                    bg-clip-text text-transparent pointer-events-none
                  "
                >
                  Automated<br />Registrations.
                </h2>

                {/* PHONE */}
                <div className="mt-[150px] md:mt-[180px]">
                  <img
                    src={phones}
                    alt="phone"
                    className="w-full drop-shadow-2xl"
                  />
                </div>

              </div>
            </div>

            {/* RIGHT SIDE — PERFECT BASELINE ALIGN */}
            <div className="relative flex flex-col justify-end">

              {/* SCROLL TEXT */}
              <div
                style={{
                  transform: `translateY(${textY}px)`,
                  opacity: textOpacity * textFadeOut,
                }}
                className="space-y-8 max-w-xl absolute bottom-0"
              >
                <p className="text-2xl md:text-3xl font-semibold text-gray-900 leading-relaxed">
                  Automate away your new patient registrations.
                  Manage your registrations in the Hub and unlock advanced analytics
                  about patients joining and leaving your practice.
                </p>

                {/* <p className="text-2xl md:text-3xl font-semibold text-gray-900 leading-relaxed">
                  
                </p> */}
              </div>

              {/* FINAL TEXT — LOCKED TO PHONE BASELINE */}
              <div
                style={{ opacity: finalOpacity }}
                className="max-w-xl pb-2 transition-opacity duration-500"
              >
                <div className="text-yellow-500 text-3xl mb-4">⚡</div>

                <h3 className="text-[52px] leading-[1.05] font-bold text-gray-900 tracking-tight">
                  Automate{" "}
                  <span className="bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
                    95%
                  </span>
                  <br />
                  of your registrations
                </h3>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
