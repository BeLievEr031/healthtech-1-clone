import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[999] w-full border-b bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">
        <h1 className="font-poppins text-lg font-semibold tracking-wide bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          Medentry
        </h1>

        <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-gray-700 mx-auto">
          <a>Registrations ⚡</a>
          <a>Bookable 🧾</a>
          <a>Labs 🧪</a>
          <a>Pricing 💳</a>
          <a>Testimonials 💙</a>
          <a>Stories ⭐</a>
        </nav>

        <div className="hidden md:block">
          <button className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white flex items-center gap-2">
            Book a call <ArrowUpRight size={16} />
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden ml-auto text-2xl"
        >
          ☰
        </button>
      </div>
    </header>
  );
}
