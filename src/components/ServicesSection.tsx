import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/services';

interface ServicesSectionProps {
  selectedServiceName: string;
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({
  selectedServiceName,
  onSelectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [expandedChecklistId, setExpandedChecklistId] = useState<string | null>(null);

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const toggleChecklist = (id: string) => {
    setExpandedChecklistId((current) => (current === id ? null : id));
  };

  return (
    <section id="services" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Functional Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">আমাদের সেবাসমূহ</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              আপনার প্রয়োজনীয় সকল ডিজিটাল সেবা এক ছাদের নিচে
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              অভিজ্ঞ অপারেটর দ্বারা প্রতিটি ফর্ম পূরণের আগে তথ্য ডাবল-চেক করে নির্ভুলভাবে
              আবেদন সম্পন্ন করা হয়।
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="সেবার বিভাগ ফিল্টার"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-slate-200 bg-white p-1 lg:self-auto"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-teal-700 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isWide={activeCategory === 'all' && Boolean(service.featured)}
              isSelected={selectedServiceName === service.name}
              isChecklistOpen={expandedChecklistId === service.id}
              onToggleChecklist={() => toggleChecklist(service.id)}
              onSelect={() => onSelectService(service.name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: ServiceItem;
  isWide: boolean;
  isSelected: boolean;
  isChecklistOpen: boolean;
  onToggleChecklist: () => void;
  onSelect: () => void;
}

function ServiceCard({
  service,
  isWide,
  isSelected,
  isChecklistOpen,
  onToggleChecklist,
  onSelect,
}: ServiceCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition-colors duration-150 sm:p-7 ${
        isWide ? 'lg:col-span-2' : ''
      } ${
        isSelected
          ? 'border-teal-700 ring-1 ring-teal-700/20'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div>
        {/* Clean Unboxed Metadata Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-teal-700">{service.number}.</span>
            <span>{service.categoryLabel}</span>
          </div>
          <div className="flex items-center gap-2 tabular-nums">
            <span>চার্জ {service.startingFee}</span>
            <span aria-hidden="true">·</span>
            <span>সময় {service.turnaround}</span>
          </div>
        </div>

        <h3 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
          {service.name}
        </h3>

        <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
          {service.summary}
        </p>

        {/* Key Inclusions */}
        <ul
          className={`mt-5 grid gap-2 text-sm text-slate-700 ${
            isWide ? 'sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {service.details.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Expandable Required Documents Checklist */}
        {isChecklistOpen && (
          <div className="mt-5 border-t border-slate-200 pt-4">
            <p className="text-sm font-semibold text-slate-900">
              প্রয়োজনীয় কাগজপত্র ({service.requiredDocuments.length}টি):
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
              {service.requiredDocuments.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Card Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onToggleChecklist}
          aria-expanded={isChecklistOpen}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          <FileText className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <span>প্রয়োজনীয় কাগজপত্র</span>
          {isChecklistOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onSelect}
          className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800 transition-colors duration-150 hover:bg-teal-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <span>আবেদন করুন</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
