import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppView = 'home' | 'register' | 'bookings';

interface HeaderProps {
  currentView: AppView;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateRegister: () => void;
  onNavigateBookings: () => void;
}

export function Header({
  currentView,
  onNavigateHome,
  onNavigateRegister,
  onNavigateBookings,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0] border-b border-[#D8DCD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateHome())}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F2417] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D2B]"
        >
          DREAM ADVENTURE CAMP
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#37473C]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('hero'))}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D2B] ${
              currentView === 'home'
                ? 'border-[#1E4D2B] text-[#0F2417]'
                : 'border-transparent hover:border-[#6E472B] hover:text-[#0F2417]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('about'))}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#6E472B] hover:text-[#0F2417] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D2B]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('activities'))}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#6E472B] hover:text-[#0F2417] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D2B]"
          >
            Activities
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateBookings)}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D2B] ${
              currentView === 'bookings'
                ? 'border-[#1E4D2B] text-[#0F2417]'
                : 'border-transparent hover:border-[#6E472B] hover:text-[#0F2417]'
            }`}
          >
            My Bookings
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateRegister)}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#163320] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]"
          >
            Register Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D8DCD4] bg-white text-[#0F2417] hover:bg-[#F1F2EE] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F0] border-t border-[#D8DCD4] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('hero'))}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2417] hover:bg-[#E5E7E2] transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('about'))}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2417] hover:bg-[#E5E7E2] transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('activities'))}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2417] hover:bg-[#E5E7E2] transition-colors cursor-pointer"
          >
            Activities
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateBookings)}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2417] hover:bg-[#E5E7E2] transition-colors cursor-pointer"
          >
            My Bookings
          </button>
          <div className="pt-2 border-t border-[#D8DCD4]">
            <button
              type="button"
              onClick={() => handleLinkClick(onNavigateRegister)}
              className="w-full px-4 py-3 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#163320] transition-colors cursor-pointer"
            >
              Register Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
