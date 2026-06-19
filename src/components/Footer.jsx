export default function Footer() {
  return (
    <footer className="bg-[#f5f6f8] pt-28 pb-16 text-gray-700">

      <div className="max-w-7xl mx-auto px-6">

        {/* Top Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-sm">

          {/* Logo */}
          <div>
            <h3 className="font-semibold text-gray-900 text-lg mb-6">
              Medentry
            </h3>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Explore</h4>
            <ul className="space-y-3">
              <li>Registrations</li>
              <li>Bookable</li>
              <li>Labs</li>
              <li>Pricing</li>
              <li>Testimonials</li>
              <li>Stories</li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Follow</h4>
            <ul className="space-y-3">
              <li>Linkedin</li>
              <li>Twitter</li>
            </ul>
          </div>

          {/* More */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">More</h4>
            <ul className="space-y-3">
              <li>About</li>
              <li>Careers</li>
              <li>Newsroom</li>
              <li>Login</li>
              <li>Bookable.health</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

        </div>

        {/* Bottom Note */}
        <div className="text-center mt-20 text-sm text-gray-500 space-y-3">
          <p>Made with 💙 in Stratford, East London.</p>
          <p>Copyright © 2026 Medentry All rights reserved.</p>
        </div>

      </div>

      {/* Sticky Contact Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t py-3 text-center text-sm">
        Got questions? Give us a call 📞
        <span className="font-semibold"> 020 4579 6836 </span>
        (Mon to Fri, 9am to 6pm)
      </div>

    </footer>
  );
}
