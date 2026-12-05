import { ArrowDown, ArrowRight, Phone } from 'lucide-react';
import { ASSETS, PROOF_STATS, SHOP_CONTACT } from '../data/services';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onApplyClick: () => void;
}

export function Hero({ onApplyClick }: HeroProps) {
  return (
    <section id="home" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-semibold text-teal-700">
              <span>{SHOP_CONTACT.tagline}</span>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-slate-600">
                দ্রুত, নির্ভুল ও বিশ্বস্ত অনলাইন সেবা
              </span>
            </p>

            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.16] tracking-tight text-slate-900">
              সকল ধরনের অনলাইন আবেদনের{' '}
              <span className="text-teal-700">বিশ্বস্ত প্রতিষ্ঠান</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              সরকারি-বেসরকারি চাকরির আবেদন, বিশ্ববিদ্যালয় ভর্তি, ই-পাসপোর্ট, এনআইডি,
              জন্ম নিবন্ধন ও বিআরটিএ সংক্রান্ত সকল ডিজিটাল কাজ সম্পন্ন করুন নির্ভুল
              যাচাইসহ এবং সাশ্রয়ী মূল্যে।
            </p>

            {/* Primary CTA + Quiet Secondary Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onApplyClick}
                className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-700 px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>অনলাইন আবেদন করুন</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>সেবাসমূহ দেখুন</span>
                <ArrowDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet Direct Contact Line */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
              <a
                href={`tel:${SHOP_CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-1.5 font-medium text-slate-800 transition-colors hover:text-teal-700"
              >
                <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span className="tabular-nums">{SHOP_CONTACT.phoneDisplay}</span>
              </a>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>{SHOP_CONTACT.hoursWeekday}</span>
            </div>
          </div>

          {/* Focal 16:9 Editorial Image */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <ResilientImage
                src={ASSETS.heroWorkspace}
                alt="নাঈম অনলাইন পয়েন্টের আধুনিক ডিজিটাল সেবা ও আবেদন ডেস্ক"
                fallbackTitle="নাঈম অনলাইন পয়েন্ট — ডিজিটাল আবেদন ডেস্ক"
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PROOF_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-[15px] font-semibold text-slate-800">{stat.label}</p>
              <p className="text-sm text-slate-500">{stat.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
