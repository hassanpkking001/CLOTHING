import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderRecord } from '../types';
import { SmartImage } from '../components/SmartImage';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    discountAmount,
    promoCode,
    orders,
    placeOrder,
    navigate,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'Cash on Delivery'>('Card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const shippingFee = cartSubtotal >= 500 || cartSubtotal === 0 ? 0 : 25;
  const taxableBase = Math.max(0, cartSubtotal - discountAmount);
  const taxAmount = Math.round(taxableBase * 0.08);
  const grandTotal = taxableBase + shippingFee + taxAmount;

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (
      !customerName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Please complete all required delivery fields.');
      return;
    }

    if (paymentMethod === 'Card') {
      const cleanCard = cardNumber.replace(/\s/g, '');
      if (cleanCard.length < 12 || cardExpiry.length < 4 || cardCvc.length < 3) {
        setFormError('Please enter valid encrypted card details or select Cash on Delivery.');
        return;
      }
    }

    const record = placeOrder({
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      country,
      paymentMethod,
      cardLast4:
        paymentMethod === 'Card'
          ? cardNumber.replace(/\s/g, '').slice(-4)
          : undefined,
      items: cart,
      subtotal: cartSubtotal,
      discount: discountAmount,
      shipping: shippingFee,
      tax: taxAmount,
      total: grandTotal,
    });

    setConfirmedOrder(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Confirmation Receipt Screen
  if (confirmedOrder) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-lg border border-[#D4AF37]/40 bg-[#111114] p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[#D4AF37]">
            <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs tracking-wider uppercase">
              {confirmedOrder.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5]">
            Order #{confirmedOrder.orderNumber} Confirmed
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            A garment dispatch receipt has been issued to{' '}
            <strong className="text-[#F4F4F5]">{confirmedOrder.email}</strong>.
          </p>

          {/* Shipping & Payment Summary */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-white/[0.08] py-6 sm:grid-cols-2 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#71717A]">
                Insured Delivery To
              </p>
              <p className="mt-1.5 font-medium text-[#F4F4F5]">{confirmedOrder.customerName}</p>
              <p className="text-[#A1A1AA]">{confirmedOrder.address}</p>
              <p className="text-[#A1A1AA]">
                {confirmedOrder.city}, {confirmedOrder.postalCode} · {confirmedOrder.country}
              </p>
              <p className="mt-1 font-mono text-xs text-[#D4D4D8]">{confirmedOrder.phone}</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-[#71717A]">
                Settlement Method
              </p>
              <p className="mt-1.5 font-medium text-[#F4F4F5]">
                {confirmedOrder.paymentMethod === 'Card'
                  ? `Encrypted Card ending in ${confirmedOrder.cardLast4}`
                  : 'Cash on Delivery (Courier Verification)'}
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Includes $60 Tailoring Credit voucher inside your garment box.
              </p>
            </div>
          </div>

          {/* Ordered Pieces */}
          <div className="mt-6 space-y-4">
            <h2 className="text-xs uppercase tracking-wider text-[#71717A]">
              Garments Ordered
            </h2>
            {confirmedOrder.items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.colorway}`}
                className="flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="h-14 w-11 shrink-0 overflow-hidden rounded-sm border border-white/10">
                    <SmartImage src={item.image} alt={item.name} />
                  </div>
                  <div>
                    <p className="font-medium text-[#F4F4F5]">{item.name}</p>
                    <p className="text-xs text-[#A1A1AA]">
                      Size {item.size} · {item.colorway} · Qty {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[#F4F4F5] tabular-nums">
                  ${(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="mt-6 border-t border-white/[0.08] pt-5 space-y-2 text-sm">
            <div className="flex justify-between text-[#A1A1AA]">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">${confirmedOrder.subtotal.toLocaleString()}</span>
            </div>
            {confirmedOrder.discount > 0 && (
              <div className="flex justify-between text-[#D4AF37]">
                <span>Privilege Discount</span>
                <span className="font-mono tabular-nums">
                  -${confirmedOrder.discount.toLocaleString()}
                </span>
              </div>
            )}
            <div className="flex justify-between text-[#A1A1AA]">
              <span>Insured Express Shipping</span>
              <span className="font-mono tabular-nums">
                {confirmedOrder.shipping === 0 ? 'Complimentary' : `$${confirmedOrder.shipping}`}
              </span>
            </div>
            <div className="flex justify-between text-[#A1A1AA]">
              <span>Estimated Duties &amp; Tax</span>
              <span className="font-mono tabular-nums">${confirmedOrder.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t border-white/[0.08] pt-3 text-base font-semibold text-[#F4F4F5]">
              <span>Total Paid</span>
              <span className="font-mono text-[#D4AF37] tabular-nums">
                ${confirmedOrder.total.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', category: 'All' })}
              className="rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966] transition-colors"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="rounded-md border border-white/15 px-6 py-3 text-sm font-medium text-[#F4F4F5] hover:border-[#D4AF37]"
            >
              Return Home
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Empty Cart Guard
  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-semibold text-[#F4F4F5]">
          Your Shopping Bag is Empty
        </h1>
        <p className="mt-3 text-sm text-[#A1A1AA]">
          Add a suit, pant coat, or pair of baggy pants before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', category: 'All' })}
          className="mt-6 rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966]"
        >
          Explore Collection
        </button>

        {orders.length > 0 && (
          <section className="mt-14 text-left rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
              Recent Orders
            </h2>
            <div className="mt-4 divide-y divide-white/[0.06]">
              {orders.map((ord) => (
                <div
                  key={ord.orderNumber}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 text-sm"
                >
                  <div>
                    <p className="font-mono font-medium text-[#D4AF37]">
                      Order #{ord.orderNumber}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">{ord.status}</p>
                  </div>
                  <p className="font-mono text-[#F4F4F5] tabular-nums">
                    ${ord.total.toLocaleString()} ({ord.items.length} item{ord.items.length === 1 ? '' : 's'})
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <button
        type="button"
        onClick={() => navigate({ page: 'shop', category: 'All' })}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:text-[#E8C966]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Return to Shop</span>
      </button>

      <div className="mt-4 flex flex-col justify-between gap-2 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5]">
            Secure Checkout
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
            256-bit TLS encrypted checkout · Card &amp; Cash on Delivery supported
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37]">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Verified Storefront</span>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Client Delivery & Payment Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-8">
          {formError && (
            <div
              role="alert"
              className="rounded-md border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-300"
            >
              {formError}
            </div>
          )}

          {/* Step 01: Contact & Delivery */}
          <section className="rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
              01. Client Details &amp; Shipping Address
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="chk-name" className="block text-xs font-medium text-[#D4D4D8]">
                  Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Marcus Sterling"
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-medium text-[#D4D4D8]">
                  Email for Receipt &amp; Tracking
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="marcus@domain.com"
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-medium text-[#D4D4D8]">
                  Phone Number (Courier Verification)
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (212) 555-0148"
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-addr" className="block text-xs font-medium text-[#D4D4D8]">
                  Street Address &amp; Suite
                </label>
                <input
                  id="chk-addr"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="450 Lexington Avenue, Apt 14B"
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-city" className="block text-xs font-medium text-[#D4D4D8]">
                  City
                </label>
                <input
                  id="chk-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York"
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-zip" className="block text-xs font-medium text-[#D4D4D8]">
                  Postal Code
                </label>
                <input
                  id="chk-zip"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10017"
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-country" className="block text-xs font-medium text-[#D4D4D8]">
                  Country
                </label>
                <select
                  id="chk-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>United Arab Emirates</option>
                  <option>Canada</option>
                  <option>Pakistan</option>
                  <option>Germany</option>
                  <option>France</option>
                </select>
              </div>
            </div>
          </section>

          {/* Step 02: Payment Selection */}
          <section className="rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
              02. Payment Method
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('Card')}
                className={`flex items-center gap-3 rounded-md border p-4 text-left transition-colors ${
                  paymentMethod === 'Card'
                    ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                    : 'border-white/10 bg-[#09090B] hover:border-white/25'
                }`}
              >
                <CreditCard
                  className={`h-5 w-5 ${
                    paymentMethod === 'Card' ? 'text-[#D4AF37]' : 'text-[#A1A1AA]'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#F4F4F5]">Credit / Debit Card</p>
                  <p className="text-xs text-[#A1A1AA]">Visa, Mastercard, Amex</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Cash on Delivery')}
                className={`flex items-center gap-3 rounded-md border p-4 text-left transition-colors ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                    : 'border-white/10 bg-[#09090B] hover:border-white/25'
                }`}
              >
                <Truck
                  className={`h-5 w-5 ${
                    paymentMethod === 'Cash on Delivery' ? 'text-[#D4AF37]' : 'text-[#A1A1AA]'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#F4F4F5]">Cash on Delivery</p>
                  <p className="text-xs text-[#A1A1AA]">Pay upon courier inspection</p>
                </div>
              </button>
            </div>

            {paymentMethod === 'Card' ? (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="chk-card" className="block text-xs font-medium text-[#D4D4D8]">
                    Card Number
                  </label>
                  <input
                    id="chk-card"
                    type="text"
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="4532 8810 2290 4012"
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 font-mono text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-exp" className="block text-xs font-medium text-[#D4D4D8]">
                    Expiration (MM/YY)
                  </label>
                  <input
                    id="chk-exp"
                    type="text"
                    inputMode="numeric"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                    placeholder="08/29"
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 font-mono text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-cvc" className="block text-xs font-medium text-[#D4D4D8]">
                    Security Code (CVC)
                  </label>
                  <input
                    id="chk-cvc"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                    placeholder="842"
                    className="mt-1.5 w-full rounded-md border border-white/10 bg-[#09090B] px-3.5 py-2.5 font-mono text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-md border border-white/[0.08] bg-[#09090B] p-4 text-sm text-[#D4D4D8]">
                Total due at doorstep:{' '}
                <strong className="font-mono text-[#D4AF37] tabular-nums">
                  ${grandTotal.toLocaleString()}
                </strong>
                . Courier will call {phone || 'your phone number'} 30 minutes before arrival.
              </div>
            )}
          </section>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-6 py-4 text-sm font-semibold tracking-wide text-[#09090B] hover:bg-[#E8C966] transition-colors"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Complete Order — ${grandTotal.toLocaleString()}</span>
          </button>
        </form>

        {/* Right: Sticky Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:p-7">
          <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
            Order Summary
          </h2>

          <ul className="mt-5 divide-y divide-white/[0.06]">
            {cart.map((item) => (
              <li
                key={`${item.productId}-${item.size}-${item.colorway}`}
                className="flex items-center gap-4 py-4"
              >
                <div className="h-16 w-12 shrink-0 overflow-hidden rounded-sm border border-white/10 bg-[#09090B]">
                  <SmartImage src={item.image} alt={item.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display text-base font-medium text-[#F4F4F5] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#A1A1AA]">
                    Size {item.size} · {item.colorway} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-mono text-sm text-[#F4F4F5] tabular-nums">
                  ${(item.price * item.quantity).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-white/[0.08] pt-4 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#A1A1AA]">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">${cartSubtotal.toLocaleString()}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#D4AF37]">
                <span>Privilege ({promoCode})</span>
                <span className="font-mono tabular-nums">-${discountAmount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-[#A1A1AA]">
              <span>Insured Express Courier</span>
              <span className="font-mono tabular-nums">
                {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
              </span>
            </div>
            <div className="flex justify-between text-[#A1A1AA]">
              <span>Estimated Tax (8%)</span>
              <span className="font-mono tabular-nums">${taxAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t border-white/[0.08] pt-3 text-base font-semibold text-[#F4F4F5]">
              <span>Total</span>
              <span className="font-mono text-[#D4AF37] tabular-nums">
                ${grandTotal.toLocaleString()}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
