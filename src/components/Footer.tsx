import { SERVICES, SHOP_CONTACT } from '../data/services';

interface FooterProps {
  onSelectService: (serviceName: string) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" className="text-xl font-bold tracking-tight text-white">
              {SHOP_CONTACT.brandName}
            </a>
            <p className="mt-1 text-sm font-medium text-teal-400">
              {SHOP_CONTACT.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              সরকারি-বেসরকারি চাকরির আবেদন, বিশ্ববিদ্যালয় ভর্তি, ই-পাসপোর্ট, এনআইডি,
              জন্ম নিবন্ধন ও বিআরটিএ সংক্রান্ত সকল অনলাইন সেবার বিশ্বস্ত কেন্দ্র।
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">দ্রুত লিংক</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  হোম
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  সেবাসমূহ
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  আমাদের সম্পর্কে
                </a>
              </li>
              <li>
                <a href="#apply" className="transition-colors hover:text-white">
                  অনলাইন আবেদন করুন
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  যোগাযোগ
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Service Links */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-white">জনপ্রিয় সেবাসমূহ</h2>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="cursor-pointer text-left text-slate-300 transition-colors hover:text-white"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© ২০২৬ {SHOP_CONTACT.brandName}। সর্বস্বত্ব সংরক্ষিত।</p>
          <p className="tabular-nums">
            {SHOP_CONTACT.phoneDisplay} · {SHOP_CONTACT.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
