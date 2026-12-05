import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { SHOP_CONTACT } from '../data/services';

interface NavbarProps {
  onApplyClick: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'হোম' },
  { href: '#services', label: 'সেবাসমূহ' },
  { href: '#about', label: 'আমাদের সম্পর্কে' },
  { href: '#contact', label: 'যোগাযোগ' },
] as const;

export function Navbar({ onApplyClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyAction = () => {
    setMobileOpen(false);
    onApplyClick();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-slate-900 transition-colors duration-150 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
        >
          {SHOP_CONTACT.brandName}
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav aria-label="মূল নেভিগেশন" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-1 text-[15px] font-medium text-slate-700 underline-offset-8 transition-colors duration-150 hover:text-teal-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action (+ Mobile Menu Toggle) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleApplyAction}
            className="hidden min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-teal-700 px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:inline-flex"
          >
            <span>আবেদন করুন</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-teal-700 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-sm md:hidden"
        >
          <nav aria-label="মোবাইল নেভিগেশন" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleMobileNav(link.href);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 transition-colors hover:bg-teal-50 hover:text-teal-800"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleApplyAction}
              className="mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-teal-800"
            >
              <span>আবেদন করুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
