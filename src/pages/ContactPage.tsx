import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Sizing & Product Inquiry');
  const [message, setMessage] = useState('');
  const [sentTicket, setSentTicket] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const ticketId = `KC-MSG-${Math.floor(1000 + Math.random() * 9000)}`;
    setSentTicket(ticketId);
    showToast(`Message received (${ticketId}).`);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-white/[0.08] pb-10">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
          Client Concierge
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F4F5]">
          Contact KASH CLOTHES
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
          Connect with our garment specialists regarding sizing, existing orders, wholesale inquiries, or private showroom visits.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Atelier Locations & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
              Direct Concierge
            </h2>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F4F4F5]">concierge@kashclothes.com</p>
                  <p className="text-xs text-[#A1A1AA]">Average response under 2 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[#F4F4F5]">+1 (212) 555-0194</p>
                  <p className="text-xs text-[#A1A1AA]">Mon–Sat, 09:00–20:00 EST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
              Showroom Ateliers
            </h2>
            <ul className="mt-5 space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F4F4F5]">New York — SoHo</p>
                  <p className="text-xs text-[#A1A1AA]">142 Mercer Street, Suite 3B, New York, NY 10012</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F4F4F5]">London — Mayfair</p>
                  <p className="text-xs text-[#A1A1AA]">28 Conduit Street, Mayfair, London W1S 2XY</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F4F4F5]">Dubai — DIFC</p>
                  <p className="text-xs text-[#A1A1AA]">Gate Village Building 04, Level 2, Dubai</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Inquiry Form */}
        <div className="lg:col-span-7 rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
          {sentTicket ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-semibold text-[#F4F4F5]">
                Inquiry Dispatched ({sentTicket})
              </h2>
              <p className="mt-2 max-w-md mx-auto text-sm text-[#A1A1AA]">
                Thank you, {name}. Our client concierge has logged your {topic.toLowerCase()} message and will reply to {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSentTicket(null);
                  setMessage('');
                }}
                className="mt-6 rounded-md border border-white/15 px-5 py-2.5 text-xs font-medium text-[#F4F4F5] hover:border-[#D4AF37]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                Send a Direct Message
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D4D4D8]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Daniel Vance"
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#D4D4D8]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="daniel@domain.com"
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-medium text-[#D4D4D8]">
                  Inquiry Department
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option>Sizing &amp; Product Inquiry</option>
                  <option>Order Status &amp; Alterations Credit</option>
                  <option>Bespoke &amp; Wedding Group Orders</option>
                  <option>Press &amp; Partnerships</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-medium text-[#D4D4D8]">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how our tailoring specialists can assist you..."
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966] transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
};
