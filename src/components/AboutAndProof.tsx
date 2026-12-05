import { ASSETS, PROCESS_STEPS, TESTIMONIALS } from '../data/services';
import { ResilientImage } from './ResilientImage';

export function AboutAndProof() {
  return (
    <section id="about" className="border-y border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top 2-Column Editorial Split: Photo + 3-Step Process */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <ResilientImage
                src={ASSETS.consultation}
                alt="অভিজ্ঞ অপারেটরের সাথে আবেদনকারীর কাগজপত্র যাচাই ও ফর্ম পূরণ"
                fallbackTitle="অভিজ্ঞ অপারেটরের সরাসরি সহায়তা"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold text-teal-700">আমাদের কাজের প্রক্রিয়া</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              কেন নাঈম অনলাইন পয়েন্টে আপনার আবেদন নিরাপদ ও নির্ভুল?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              একটি ছোট বানান বা জন্ম তারিখের ভুলে গুরুত্বপূর্ণ চাকরি বা ভর্তি আবেদন বাতিল
              হয়ে যেতে পারে। তাই প্রতিটি আবেদন আমরা তিনটি ধাপে সতর্কতার সাথে যাচাই করে
              সম্পন্ন করি।
            </p>

            {/* 3 Numbered Workflow Steps */}
            <ol className="mt-8 space-y-6 border-t border-slate-200 pt-7">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="grid grid-cols-[2.5rem_1fr] gap-4">
                  <span className="text-lg font-bold text-teal-700 tabular-nums">
                    {step.number}.
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Adjacent Client Proof / Attributable Testimonials */}
        <div className="mt-16 border-t border-slate-200 pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-teal-700">সেবাগ্রহীতাদের অভিজ্ঞতা</p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                নিয়মিত গ্রাহকদের বাস্তব মতামত
              </h3>
            </div>
            <p className="text-sm text-slate-500">
              চাকরি, ভর্তি ও পাসপোর্ট সেবা গ্রহণকারীদের অভিজ্ঞতা
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <blockquote className="text-[15px] leading-relaxed text-slate-700">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-slate-200 pt-4">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    <span>{item.role}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-teal-700">{item.serviceUsed}</span>
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
