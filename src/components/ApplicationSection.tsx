import { useEffect, useMemo, useState, type FormEvent, type RefObject } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  MessageSquare,
  Printer,
  RotateCcw,
  Search,
} from 'lucide-react';
import { SERVICES, SHOP_CONTACT } from '../data/services';

export interface SubmittedRequest {
  trackingId: string;
  applicantName: string;
  phone: string;
  serviceName: string;
  deliveryMode: 'shop' | 'whatsapp';
  urgency: 'normal' | 'urgent';
  notes: string;
  createdAt: string;
  statusLabel: string;
}

interface ApplicationSectionProps {
  selectedServiceName: string;
  onServiceChange: (serviceName: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const STORAGE_KEY = 'naim_online_point_requests_v1';

function generateTrackingId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `NOP-26-${randomDigits}`;
}

function formatCurrentTimeBn(): string {
  try {
    return new Intl.DateTimeFormat('bn-BD', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toLocaleString();
  }
}

function normalizePhone(input: string): string {
  const bengaliDigits = '০১২৩৪৫৬৭৮৯';
  return input
    .split('')
    .map((ch) => {
      const idx = bengaliDigits.indexOf(ch);
      return idx >= 0 ? String(idx) : ch;
    })
    .join('')
    .replace(/[\s-]/g, '');
}

export function ApplicationSection({
  selectedServiceName,
  onServiceChange,
  nameInputRef,
}: ApplicationSectionProps) {
  const [activeTab, setActiveTab] = useState<'new' | 'track'>('new');

  // Form states
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'shop' | 'whatsapp'>('whatsapp');
  const [urgency, setUrgency] = useState<'normal' | 'urgent'>('normal');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; service?: string }>({});

  // Submitted slip + local persistence
  const [latestSlip, setLatestSlip] = useState<SubmittedRequest | null>(null);
  const [savedRequests, setSavedRequests] = useState<SubmittedRequest[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedRequest[]) : [];
    } catch {
      return [];
    }
  });
  const [copiedId, setCopiedId] = useState(false);

  // Document readiness checklist state per service
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  // Tracker search state
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedRequests));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [savedRequests]);

  const currentService = useMemo(
    () => SERVICES.find((s) => s.name === selectedServiceName) ?? SERVICES[0],
    [selectedServiceName],
  );

  const readyDocsCount = useMemo(() => {
    return currentService.requiredDocuments.filter(
      (doc) => checkedDocs[`${currentService.id}:${doc}`],
    ).length;
  }, [checkedDocs, currentService]);

  const toggleDocReady = (doc: string) => {
    const key = `${currentService.id}:${doc}`;
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; service?: string } = {};

    const trimmedName = applicantName.trim();
    const normalizedPhone = normalizePhone(phone.trim());

    if (trimmedName.length < 2) {
      nextErrors.name = 'অনুগ্রহ করে আবেদনকারীর পূর্ণ নাম লিখুন।';
    }

    if (!/^(\+?88)?01[3-9]\d{8}$/.test(normalizedPhone)) {
      nextErrors.phone =
        'সঠিক ১১ সংখ্যার বাংলাদেশের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।';
    }

    if (!selectedServiceName) {
      nextErrors.service = 'অনুগ্রহ করে একটি সেবা নির্বাচন করুন।';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const newRequest: SubmittedRequest = {
      trackingId: generateTrackingId(),
      applicantName: trimmedName,
      phone: normalizedPhone,
      serviceName: selectedServiceName,
      deliveryMode,
      urgency,
      notes: notes.trim(),
      createdAt: formatCurrentTimeBn(),
      statusLabel: 'অনুরোধ গৃহীত হয়েছে — অপারেটর শীঘ্রই যোগাযোগ করবেন',
    };

    setLatestSlip(newRequest);
    setSavedRequests((prev) => [newRequest, ...prev].slice(0, 20));
    setCopiedId(false);
  };

  const handleResetForm = () => {
    setLatestSlip(null);
    setApplicantName('');
    setPhone('');
    setNotes('');
    setErrors({});
    setUrgency('normal');
  };

  const handleCopyTrackingId = async (trackingId: string) => {
    try {
      await navigator.clipboard.writeText(trackingId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  const filteredTrackedRequests = useMemo(() => {
    const query = normalizePhone(searchQuery.trim()).toLowerCase();
    if (!query) return savedRequests;
    return savedRequests.filter(
      (item) =>
        item.trackingId.toLowerCase().includes(query) ||
        normalizePhone(item.phone).includes(query) ||
        item.applicantName.toLowerCase().includes(query),
    );
  }, [savedRequests, searchQuery]);

  const buildWhatsAppHref = (req: SubmittedRequest) => {
    const message = [
      `আসসালামু আলাইকুম, আমি নাঈম অনলাইন পয়েন্ট থেকে আবেদন অনুরোধ পাঠিয়েছি।`,
      `ট্র্যাকিং আইডি: ${req.trackingId}`,
      `নাম: ${req.applicantName}`,
      `মোবাইল: ${req.phone}`,
      `সেবা: ${req.serviceName}`,
      `ধরন: ${req.urgency === 'urgent' ? 'জরুরি (আজকের মধ্যে)' : 'সাধারণ'}`,
      req.notes ? `বিবরণ: ${req.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${SHOP_CONTACT.whatsappRaw}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="apply" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">অনলাইন আবেদন ডেস্ক</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              ঘরে বসেই আপনার আবেদনের অনুরোধ জমা দিন
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              নিচের ফর্মে আপনার নাম, মোবাইল নম্বর ও প্রয়োজনীয় সেবা নির্বাচন করুন। জমা
              দেওয়ার সাথে সাথে একটি ট্র্যাকিং রসিদ পাবেন এবং আমাদের অপারেটর যোগাযোগ করবেন।
            </p>
          </div>

          <div
            role="tablist"
            aria-label="আবেদন ফর্ম বা ট্র্যাকিং নির্বাচন"
            className="inline-flex items-center gap-1 self-start rounded-xl border border-slate-200 bg-white p-1 lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'new'}
              onClick={() => setActiveTab('new')}
              className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                activeTab === 'new'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              নতুন আবেদন অনুরোধ
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'track'}
              onClick={() => setActiveTab('track')}
              className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                activeTab === 'track'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              রসিদ ও অবস্থা যাচাই ({savedRequests.length})
            </button>
          </div>
        </div>

        {/* Main 2-Column Interactive Workspace */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Form / Slip OR Tracker */}
          <div className="lg:col-span-7">
            {activeTab === 'new' ? (
              latestSlip ? (
                <div className="rounded-2xl border border-teal-700/30 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-teal-700">
                          আবেদনের অনুরোধ সফলভাবে গৃহীত হয়েছে
                        </p>
                        <h3 className="mt-1 text-2xl font-bold text-slate-900">
                          অনলাইন আবেদন রসিদ
                        </h3>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-xs font-medium text-slate-500">ট্র্যাকিং আইডি</p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                          {latestSlip.trackingId}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyTrackingId(latestSlip.trackingId)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                          aria-label="ট্র্যাকিং আইডি কপি করুন"
                        >
                          {copiedId ? (
                            <Check className="h-4 w-4 text-teal-700" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-slate-500">আবেদনকারীর নাম</dt>
                      <dd className="mt-1 font-semibold text-slate-900">
                        {latestSlip.applicantName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">মোবাইল নম্বর</dt>
                      <dd className="mt-1 font-mono font-medium text-slate-900 tabular-nums">
                        {latestSlip.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">নির্বাচিত সেবা</dt>
                      <dd className="mt-1 font-semibold text-teal-800">
                        {latestSlip.serviceName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">সেবা গ্রহণের মাধ্যম</dt>
                      <dd className="mt-1 font-medium text-slate-900">
                        {latestSlip.deliveryMode === 'whatsapp'
                          ? 'হোয়াটসঅ্যাপে কাগজ ও পিডিএফ'
                          : 'সরাসরি কেন্দ্রে উপস্থিত হয়ে'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">অগ্রাধিকার</dt>
                      <dd className="mt-1 font-medium text-slate-900">
                        {latestSlip.urgency === 'urgent'
                          ? 'জরুরি (আজকের মধ্যে)'
                          : 'সাধারণ'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">জমা দেওয়ার সময়</dt>
                      <dd className="mt-1 font-medium text-slate-900 tabular-nums">
                        {latestSlip.createdAt}
                      </dd>
                    </div>
                  </dl>

                  {latestSlip.notes && (
                    <div className="mt-5 border-t border-slate-100 pt-4 text-sm">
                      <p className="text-slate-500">অতিরিক্ত বিবরণ</p>
                      <p className="mt-1 text-slate-800">{latestSlip.notes}</p>
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
                    <a
                      href={buildWhatsAppHref(latestSlip)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>হোয়াটসঅ্যাপে কাগজপত্র পাঠান</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                    >
                      <Printer className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>রসিদ প্রিন্ট</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>নতুন আবেদন</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Applicant Name */}
                    <div className="sm:col-span-1">
                      <label
                        htmlFor="applicant-name"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        আবেদনকারীর পূর্ণ নাম <span className="text-red-600">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="applicant-name"
                        type="text"
                        value={applicantName}
                        onChange={(e) => {
                          setApplicantName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="যেমন: মোঃ রাশেদুল ইসলাম"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 focus:border-teal-700 focus:ring-teal-700/15'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div className="sm:col-span-1">
                      <label
                        htmlFor="applicant-phone"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        মোবাইল / হোয়াটসঅ্যাপ নম্বর <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="applicant-phone"
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone)
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="017XXXXXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 font-mono text-[15px] text-slate-900 tabular-nums placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 focus:border-teal-700 focus:ring-teal-700/15'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Service Selection */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="service-select"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        কোন সেবাটি নিতে চান? <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="service-select"
                        value={selectedServiceName}
                        onChange={(e) => {
                          onServiceChange(e.target.value);
                          if (errors.service)
                            setErrors((prev) => ({ ...prev, service: undefined }));
                        }}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.name}>
                            {service.number}. {service.name} ({service.startingFee})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Delivery Mode */}
                    <div className="sm:col-span-1">
                      <span className="block text-sm font-semibold text-slate-800">
                        সেবা গ্রহণের মাধ্যম
                      </span>
                      <div className="mt-1.5 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDeliveryMode('whatsapp')}
                          className={`min-h-[42px] cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                            deliveryMode === 'whatsapp'
                              ? 'border-teal-700 bg-teal-50 text-teal-900'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          হোয়াটসঅ্যাপে পিডিএফ
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeliveryMode('shop')}
                          className={`min-h-[42px] cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                            deliveryMode === 'shop'
                              ? 'border-teal-700 bg-teal-50 text-teal-900'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          সরাসরি কেন্দ্রে
                        </button>
                      </div>
                    </div>

                    {/* Urgency */}
                    <div className="sm:col-span-1">
                      <span className="block text-sm font-semibold text-slate-800">
                        আবেদনের সময়সীমা
                      </span>
                      <div className="mt-1.5 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setUrgency('normal')}
                          className={`min-h-[42px] cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                            urgency === 'normal'
                              ? 'border-teal-700 bg-teal-50 text-teal-900'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          সাধারণ
                        </button>
                        <button
                          type="button"
                          onClick={() => setUrgency('urgent')}
                          className={`min-h-[42px] cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                            urgency === 'urgent'
                              ? 'border-teal-700 bg-teal-50 text-teal-900'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          জরুরি (আজই)
                        </button>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="applicant-notes"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        পদের নাম, প্রতিষ্ঠানের নাম বা অতিরিক্ত তথ্য (ঐচ্ছিক)
                      </label>
                      <textarea
                        id="applicant-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="যেমন: ৪৭তম বিসিএস আবেদন / ই-পাসপোর্ট নবায়ন / আবেদনের শেষ তারিখ উল্লেখ করুন..."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                    <p className="text-xs text-slate-500">
                      অনুরোধ জমার পর কোনো অগ্রিম টাকা লাগবে না — ফর্ম যাচাই শেষে পেমেন্ট।
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-700 px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                      <span>আবেদন অনুরোধ জমা দিন</span>
                    </button>
                  </div>
                </form>
              )
            ) : (
              /* Tracker Tab */
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <label
                  htmlFor="tracker-search"
                  className="block text-sm font-semibold text-slate-800"
                >
                  ট্র্যাকিং আইডি বা মোবাইল নম্বর দিয়ে খুঁজুন
                </label>
                <div className="relative mt-2">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="tracker-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="যেমন: NOP-26-4821 বা 017XXXXXXXX"
                    className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                  />
                </div>

                {filteredTrackedRequests.length === 0 ? (
                  <div className="mt-8 border-t border-slate-100 pt-8 text-center">
                    <p className="text-base font-semibold text-slate-800">
                      {savedRequests.length === 0
                        ? 'এখনো কোনো আবেদন অনুরোধ জমা দেওয়া হয়নি'
                        : 'আপনার অনুসন্ধানের সাথে মিলে এমন কোনো রসিদ পাওয়া যায়নি'}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      নতুন আবেদন জমা দিলে আপনার ট্র্যাকিং রসিদ এখানে স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকবে।
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('new')}
                      className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
                    >
                      নতুন আবেদন করুন
                    </button>
                  </div>
                ) : (
                  <ul className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                    {filteredTrackedRequests.map((req) => (
                      <li key={req.trackingId} className="py-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-sm font-semibold text-teal-800 tabular-nums">
                            {req.trackingId}
                          </span>
                          <span className="text-xs text-slate-500 tabular-nums">
                            {req.createdAt}
                          </span>
                        </div>
                        <p className="mt-1 font-semibold text-slate-900">
                          {req.serviceName}{' '}
                          <span className="font-normal text-slate-500">
                            · {req.applicantName} ({req.phone})
                          </span>
                        </p>
                        <p className="mt-1 text-sm text-teal-700">{req.statusLabel}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Live Interactive Document Readiness Checklist */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold text-teal-700">
                    কাগজপত্র প্রস্তুতি তালিকা
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    {currentService.name}
                  </h3>
                </div>
                <div className="text-right text-xs text-slate-500 tabular-nums">
                  <p className="font-semibold text-slate-900">
                    {readyDocsCount}/{currentService.requiredDocuments.length} প্রস্তুত
                  </p>
                  <p>{currentService.startingFee}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                আবেদন করার আগে নিচের কাগজগুলো আপনার কাছে প্রস্তুত আছে কিনা টিক দিয়ে মিলিয়ে
                নিন। কোনো কাগজ না থাকলেও আমাদের জানালে বিকল্প সমাধান বলে দেব।
              </p>

              <ul className="mt-5 space-y-3">
                {currentService.requiredDocuments.map((doc) => {
                  const key = `${currentService.id}:${doc}`;
                  const isChecked = Boolean(checkedDocs[key]);
                  return (
                    <li key={doc}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-lg p-1.5 transition-colors hover:bg-slate-50">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleDocReady(doc)}
                          className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-teal-700 accent-teal-700 focus:ring-teal-700"
                        />
                        <span
                          className={`text-sm leading-relaxed ${
                            isChecked ? 'text-slate-400 line-through' : 'text-slate-700'
                          }`}
                        >
                          {doc}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 border-t border-slate-200 pt-5 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">আনুমানিক সময় ও চার্জ</p>
                <p className="mt-1 tabular-nums">
                  সমাপ্তির সময়: {currentService.turnaround} · সার্ভিস চার্জ:{' '}
                  {currentService.startingFee} (সরকারি ফি আলাদা)
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
