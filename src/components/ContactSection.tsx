import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { ASSETS, FAQ_ITEMS, SHOP_CONTACT } from '../data/services';
import { ResilientImage } from './ResilientImage';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleCopy = async (field: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="contact" className="border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Contact Details + Editorial Image */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-teal-700">যোগাযোগ ও ঠিকানা</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                সরাসরি কথা বলুন অথবা আমাদের কেন্দ্রে চলে আসুন
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                কোনো ফর্ম পূরণের নিয়ম, জরুরি ডেডলাইন বা প্রয়োজনীয় কাগজপত্র জানতে কল
                করুন কিংবা হোয়াটসঅ্যাপে বার্তা পাঠান।
              </p>

              {/* Contact Items */}
              <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        ফোন ও হোয়াটসঅ্যাপ
                      </dt>
                      <dd className="mt-0.5 text-base font-semibold text-slate-900 tabular-nums">
                        <a
                          href={`tel:${SHOP_CONTACT.phoneRaw}`}
                          className="hover:text-teal-700"
                        >
                          {SHOP_CONTACT.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', SHOP_CONTACT.phoneRaw)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                        <span>কপি হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>নম্বর কপি</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">ইমেইল</dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-slate-900">
                        <a
                          href={`mailto:${SHOP_CONTACT.email}`}
                          className="hover:text-teal-700"
                        >
                          {SHOP_CONTACT.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', SHOP_CONTACT.email)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                        <span>কপি হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>ইমেইল কপি</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3 py-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">কেন্দ্রের ঠিকানা</dt>
                    <dd className="mt-0.5 text-[15px] font-medium text-slate-900">
                      {SHOP_CONTACT.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-4">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">খোলা থাকার সময়</dt>
                    <dd className="mt-0.5 text-[15px] font-medium text-slate-900">
                      {SHOP_CONTACT.hoursWeekday}
                      <span className="block text-sm font-normal text-slate-600">
                        {SHOP_CONTACT.hoursFriday}
                      </span>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${SHOP_CONTACT.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>হোয়াটসঅ্যাপে বার্তা পাঠান</span>
              </a>
              <a
                href={`tel:${SHOP_CONTACT.phoneRaw}`}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <Phone className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>সরাসরি কল করুন</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <ResilientImage
                src={ASSETS.documents}
                alt="সুসজ্জিত পাসপোর্ট, অফিসিয়াল ফোল্ডার ও আবেদন ফর্ম"
                fallbackTitle="নির্ভুল ডকুমেন্টেশন ও আবেদন প্রস্তুতি"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Practical FAQ Accordion */}
        <div className="mt-16 border-t border-slate-200 pt-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">সাধারণ জিজ্ঞাসা</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              আবেদন সংক্রান্ত সাধারণ প্রশ্ন ও উত্তর
            </h3>
          </div>

          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-semibold text-slate-900 transition-colors hover:text-teal-700"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp
                        className="h-5 w-5 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-[15px] leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
