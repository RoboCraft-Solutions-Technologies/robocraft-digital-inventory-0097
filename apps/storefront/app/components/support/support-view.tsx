'use client';

import { useState } from 'react';
import { faqs } from '../../data/catalogue';
import { Button } from '../ui/button';
import { Reveal } from '../ui/reveal';
import { Accordion } from '../ui/states';

const STEPS = [
  { number: '01', title: 'Choose a starting point', body: 'Start with a guided circuit lab or jump straight into a complete rover kit. Every product lists what you need and what is included.' },
  { number: '02', title: 'Build with clear guides', body: 'Illustrated instructions, labelled parts, and modular mounting points let you assemble with confidence — no soldering required to begin.' },
  { number: '03', title: 'Experiment and expand', body: 'Swap sensors, add servos, and change the chassis geometry. Everything shares a common grid and connector standard.' },
];

export function SupportView() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Product advice', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 8) {
      setError('Please add your name, a valid email, and a short message.');
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <>
      <section className="section-space bg-white">
        <Reveal className="shell-text">
          <p className="text-caption mb-5 text-muted">SUPPORT</p>
          <h1 className="text-section">Here to help you build.</h1>
          <p className="text-body mt-6 max-w-[640px] text-muted">
            From your first LED to your first autonomous rover, answers and guidance are a click away.
          </p>
        </Reveal>
      </section>

      <section id="how-it-works" className="section-space bg-black text-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-white/50">HOW IT WORKS</p>
          <h2 className="text-section">Three steps to motion.</h2>
          <div className="mt-16">
            {STEPS.map((step) => (
              <div key={step.number} className="grid gap-4 border-t border-white/15 py-10 md:grid-cols-[100px_1fr_1.2fr] md:gap-10">
                <span className="text-caption text-white/45">{step.number}</span>
                <h3 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[34px]">{step.title}</h3>
                <p className="text-body text-white/65">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section-space bg-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-muted">FAQ</p>
          <h2 className="text-section mb-14">Frequently asked.</h2>
          <Accordion items={faqs} />
        </div>
      </section>

      <section id="shipping" className="section-space bg-surface">
        <div className="shell-text grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-caption mb-5 text-muted">DELIVERY</p>
            <h2 className="text-[40px] font-semibold tracking-[-0.02em]">Shipping.</h2>
            <p className="text-body mt-5 text-muted">
              Standard delivery takes 4–6 business days and is free on orders of ₹5,000 or more.
              Express delivery takes 1–2 business days for a flat ₹299. All deliveries shown in this
              storefront are simulated.
            </p>
          </div>
          <div>
            <p className="text-caption mb-5 text-muted">RETURNS</p>
            <h2 className="text-[40px] font-semibold tracking-[-0.02em]">Returns.</h2>
            <p className="text-body mt-5 text-muted">
              Unopened kits can be returned within 14 days of delivery. Keep the original packaging
              and components complete. This demonstration storefront does not process real returns.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section-space bg-black text-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-white/50">CONTACT</p>
          <h2 className="text-section">Ask us anything.</h2>
          <p className="text-body mt-5 max-w-[560px] text-white/65">
            Send a message and we&apos;ll point you in the right direction. This form is a local
            demonstration and does not send email.
          </p>

          {sent ? (
            <div className="mt-12 border-t border-white/15 pt-10" role="status">
              <h3 className="text-[28px] font-semibold tracking-[-0.02em]">Message received.</h3>
              <p className="text-body mt-4 text-white/65">
                Thanks, {form.name}. This is a mock submission — your message was not sent anywhere.
              </p>
              <button
                type="button"
                className="text-link mt-6 text-caption"
                onClick={() => {
                  setSent(false);
                  setForm({ name: '', email: '', topic: 'Product advice', message: '' });
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-12 max-w-[680px] space-y-8" noValidate>
              <div className="grid gap-8 sm:grid-cols-2">
                <label>
                  <span className="text-caption text-white/55">Name</span>
                  <input
                    className="field border-white/25 text-white placeholder:text-white/35"
                    value={form.name}
                    onChange={(event) => setForm((f) => ({ ...f, name: event.target.value }))}
                    placeholder="Your name"
                  />
                </label>
                <label>
                  <span className="text-caption text-white/55">Email</span>
                  <input
                    type="email"
                    className="field border-white/25 text-white placeholder:text-white/35"
                    value={form.email}
                    onChange={(event) => setForm((f) => ({ ...f, email: event.target.value }))}
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-caption text-white/55">Topic</span>
                <select
                  className="field border-white/25 text-white [&>option]:text-ink"
                  value={form.topic}
                  onChange={(event) => setForm((f) => ({ ...f, topic: event.target.value }))}
                >
                  <option>Product advice</option>
                  <option>Build help</option>
                  <option>Order question</option>
                  <option>Shipping &amp; returns</option>
                </select>
              </label>
              <label className="block">
                <span className="text-caption text-white/55">Message</span>
                <textarea
                  rows={4}
                  className="field border-white/25 text-white placeholder:text-white/35"
                  value={form.message}
                  onChange={(event) => setForm((f) => ({ ...f, message: event.target.value }))}
                  placeholder="Tell us what you're building or what you need help with."
                />
              </label>
              {error ? <p role="alert" className="text-caption text-[#ff6961]">{error}</p> : null}
              <Button type="submit" variant="light">Send message</Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
