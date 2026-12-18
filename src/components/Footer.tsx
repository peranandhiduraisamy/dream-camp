import { MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateRegister: () => void;
  onNavigateBookings: () => void;
}

export function Footer({
  onNavigateHome,
  onNavigateRegister,
  onNavigateBookings,
}: FooterProps) {
  return (
    <footer className="bg-[#0F2417] text-[#F7F4EC] border-t border-[#1E4D2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1E4D2B]">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold text-white tracking-tight">
              DREAM ADVENTURE CAMP
            </h2>
            <p className="text-sm text-[#D8DCD4] leading-relaxed max-w-md">
              Explore Nature. Experience Adventure. Create Memories. Eco-friendly
              wilderness expeditions, rope courses, and highland camping in the
              Western Ghats of Tamil Nadu.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#B8C4BA] uppercase">
              Camp Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('hero')}
                  className="text-[#F7F4EC] hover:text-white hover:underline cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('about')}
                  className="text-[#F7F4EC] hover:text-white hover:underline cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('activities')}
                  className="text-[#F7F4EC] hover:text-white hover:underline cursor-pointer"
                >
                  Adventure Activities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateRegister}
                  className="text-[#F7F4EC] hover:text-white hover:underline cursor-pointer"
                >
                  Camp Registration Form
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateBookings}
                  className="text-[#F7F4EC] hover:text-white hover:underline cursor-pointer"
                >
                  My Bookings
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#B8C4BA] uppercase">
              Basecamp Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#D8DCD4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8C4BA] shrink-0 mt-0.5" />
                <span>
                  Shervaroy &amp; Kolli Wilderness Ridge, Salem District, Tamil Nadu
                  636601, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B8C4BA] shrink-0" />
                <span className="tabular-nums">+91 98400 72190</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B8C4BA] shrink-0" />
                <span>basecamp@dreamadventurecamp.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8C4BA]">
          <p>
            &copy; {new Date().getFullYear()} Dream Adventure Camp, Tamil Nadu.
            All rights reserved.
          </p>
          <p>Leave No Trace Certified Eco-Campsite · Certified Mountain Guides</p>
        </div>
      </div>
    </footer>
  );
}
