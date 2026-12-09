import React, { useState } from 'react';
import { Calendar, CheckCircle2, Ruler, Scissors, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ServicesPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('Made-to-Measure Suiting');
  const [location, setLocation] = useState('New York — SoHo Atelier');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const services = [
    {
      code: '01. Made-to-Measure',
      title: 'Bespoke & Made-to-Measure Suiting',
      timeline: '3–4 Weeks · Starting at $1,250',
      description:
        'Full 3D body-proportion mapping paired with over 40 Italian and British Super 150s–180s wool swatches, custom Cupro lining selection, and monogrammed gold thread.',
      icon: Ruler,
    },
    {
      code: '02. Express Alterations',
      title: 'Precision Tailoring & Hem Calibration',
      timeline: '48-Hour Turnaround · $60 Credit Included',
      description:
        'Sleeve pitch optimization, waist suppression, working surgeon cuff finishing, and exact trouser break adjustment for suits, pant coats, and baggy pants.',
      icon: Scissors,
    },
    {
      code: '03. Executive Wardrobe',
      title: 'Private Capsule & Wedding Curation',
      timeline: 'By Private Appointment',
      description:
        'Dedicated master stylist consultation to coordinate groom party black-tie ensembles, executive travel capsules, or red-carpet double-breasted pant coats.',
      icon: Sparkles,
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const refId = `FIT-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    showToast(`Private fitting request ${refId} confirmed.`);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-white/[0.08] pb-10">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
          Atelier Services
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F4F5]">
          Bespoke Tailoring &amp; Client Care
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          Beyond ready-to-wear, KASH CLOTHES delivers digital precision fitting, express garment alterations, and private wardrobe curation across our global ateliers.
        </p>
      </div>

      {/* Service Offerings Grid */}
      <section className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
        {services.map((srv) => {
          const Icon = srv.icon;
          return (
            <div
              key={srv.code}
              className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#D4AF37]">{srv.code}</span>
                  <Icon className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold text-[#F4F4F5]">
                  {srv.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {srv.description}
                </p>
              </div>
              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <p className="font-mono text-xs text-[#D4D4D8]">{srv.timeline}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Private Fitting Booking Form */}
      <section className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
            Private Appointments
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5]">
            Reserve Your Atelier Session
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            Meet one-on-one with a senior KASH CLOTHES pattern specialist in person or via guided remote measurement consultation.
          </p>
          <dl className="mt-8 space-y-4 border-t border-white/[0.08] pt-6 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#71717A]">
                Session Duration
              </dt>
              <dd className="mt-1 font-medium text-[#F4F4F5]">45–60 Minutes · Complimentary</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#71717A]">
                Global Virtual Fitting
              </dt>
              <dd className="mt-1 font-medium text-[#F4F4F5]">
                Available worldwide with guided measuring kit dispatch
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
          {submittedRef ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F4F4F5]">
                Appointment Confirmed ({submittedRef})
              </h3>
              <p className="mt-2 max-w-md mx-auto text-sm text-[#A1A1AA]">
                Thank you, {name}. Our specialist at <strong className="text-[#F4F4F5]">{location}</strong> has reserved your {serviceType} inquiry and sent calendar details to {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setNotes('');
                }}
                className="mt-6 rounded-md border border-white/15 px-5 py-2.5 text-xs font-medium text-[#F4F4F5] hover:border-[#D4AF37]"
              >
                Book Another Session
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fit-name" className="block text-xs font-medium text-[#D4D4D8]">
                    Full Name
                  </label>
                  <input
                    id="fit-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alexander Sterling"
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="fit-email" className="block text-xs font-medium text-[#D4D4D8]">
                    Email Address
                  </label>
                  <input
                    id="fit-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@domain.com"
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fit-service" className="block text-xs font-medium text-[#D4D4D8]">
                    Service Required
                  </label>
                  <select
                    id="fit-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option>Made-to-Measure Suiting</option>
                    <option>Pant Coat Tailoring</option>
                    <option>Baggy Pants Hem Calibration</option>
                    <option>Wedding &amp; Event Styling</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fit-location" className="block text-xs font-medium text-[#D4D4D8]">
                    Preferred Atelier
                  </label>
                  <select
                    id="fit-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option>New York — SoHo Atelier</option>
                    <option>London — Mayfair Studio</option>
                    <option>Dubai — DIFC Lounge</option>
                    <option>Remote Virtual Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="fit-date" className="block text-xs font-medium text-[#D4D4D8]">
                  Preferred Date
                </label>
                <div className="relative mt-1.5">
                  <Calendar
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                    aria-hidden="true"
                  />
                  <input
                    id="fit-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-md border border-white/10 bg-[#09090B] py-2.5 pl-10 pr-3.5 text-sm text-[#F4F4F5] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fit-notes" className="block text-xs font-medium text-[#D4D4D8]">
                  Garment Notes or Event Date (Optional)
                </label>
                <textarea
                  id="fit-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share garment interests, sizing questions, or upcoming event dates..."
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966] transition-colors"
              >
                Request Fitting Appointment
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};
