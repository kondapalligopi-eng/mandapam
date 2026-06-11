import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DISTRICT_NAMES, localitiesOf } from '@/data/karnataka';
import { submitForm } from '@/lib/submitForm';

export function ListMandapam() {
  const navigate = useNavigate();
  const goBack = () => (typeof window !== 'undefined' && window.history.length > 1 ? navigate(-1) : navigate('/mandapams'));

  const [form, setForm] = useState({
    name: '',
    district: '',
    locality: '',
    address: '',
    capacityMin: '',
    capacityMax: '',
    amenities: '',
    hours: '',
    phone: '',
    email: '',
    website: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const localityOptions = form.district ? localitiesOf(form.district) : [];

  const onChange = <K extends keyof typeof form>(key: K, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const onDistrictChange = (value: string) => {
    setForm((f) => ({ ...f, district: value, locality: '' }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.district || !form.locality || !form.address.trim() || !form.phone.trim()) {
      setError('Please fill in all required fields (marked with *).');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await submitForm(`New mandapam listing: ${form.name}`, {
        venue_name: form.name,
        district: form.district,
        locality: form.locality,
        address: form.address,
        capacity: form.capacityMin || form.capacityMax ? `${form.capacityMin || '?'} – ${form.capacityMax || '?'} guests` : '—',
        amenities: form.amenities || '—',
        open_hours: form.hours || '—',
        phone: form.phone,
        email: form.email || '—',
        website: form.website || '—',
        description: form.description || '—',
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const labelClass = 'block text-sm font-bold text-maroon-900 mb-1.5';
  const inputClass =
    'w-full px-3.5 py-2.5 border-2 border-warm-300 rounded-lg text-sm outline-none focus:border-maroon-500 placeholder:text-warm-400 transition-colors';

  return (
    <div className="bg-cream-50 min-h-screen">
      {/* ── Header ───────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-paisley text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/25 via-orange-400/15 to-yellow-300/30" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white mb-4 transition-colors"
          >
            <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-gold-300 uppercase mb-2">
            Grow with ShubhMandap
          </p>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl text-white leading-tight"
            style={{ fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', fontWeight: 800, letterSpacing: '-0.02em' }}
          >
            List your Kalyana Mandapam
          </h1>
          <div className="mt-3 h-0.5 w-16 bg-gold-400 rounded-full" />
          <p className="mt-3 text-sm sm:text-base text-cream-100/90">
            Tell us about your kalyana mandapam and we'll review and add it to the ShubhMandap directory.
          </p>
        </div>
      </section>

      {/* ── Form ─────────────────────────────────────────────────────── */}
      <section className="py-10 sm:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-cream-200 bg-white shadow-sm p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-6">
                <div className="text-5xl mb-4">🛕</div>
                <h2
                  className="text-2xl text-maroon-900 mb-2"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', fontWeight: 800, letterSpacing: '-0.02em' }}
                >
                  Submitted for review!
                </h2>
                <p className="text-sm text-warm-700 mb-6 max-w-md mx-auto">
                  Thanks for submitting <span className="font-bold">{form.name}</span>. Our team will review
                  the details and reach out within two working days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', district: '', locality: '', address: '', capacityMin: '', capacityMax: '', amenities: '', hours: '', phone: '', email: '', website: '', description: '' });
                  }}
                  className="px-5 py-2.5 rounded-full border-2 border-warm-300 text-warm-700 hover:bg-cream-100 text-sm font-semibold transition-colors"
                >
                  List another mandapam
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                {error && (
                  <div className="rounded-lg bg-rose-50 border border-rose-200 px-4 py-2 text-sm text-rose-800">
                    {error}
                  </div>
                )}

                <div>
                  <label className={labelClass}>Mandapam name <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => onChange('name', e.target.value)}
                    placeholder="e.g. Sri Mahalakshmi Kalyana Mandapam"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>District <span className="text-rose-500">*</span></label>
                    <select
                      required
                      value={form.district}
                      onChange={(e) => onDistrictChange(e.target.value)}
                      className={`${inputClass} bg-white cursor-pointer ${form.district ? 'text-warm-800' : 'text-warm-400'}`}
                    >
                      <option value="">Choose a district</option>
                      {DISTRICT_NAMES.map((d) => (
                        <option key={d} value={d} className="text-warm-800">{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Locality <span className="text-rose-500">*</span></label>
                    <select
                      required
                      value={form.locality}
                      onChange={(e) => onChange('locality', e.target.value)}
                      disabled={!form.district}
                      className={`${inputClass} bg-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${form.locality ? 'text-warm-800' : 'text-warm-400'}`}
                    >
                      <option value="">{form.district ? 'Please select a locality' : 'Pick a district first'}</option>
                      {localityOptions.map((l) => (
                        <option key={l} value={l} className="text-warm-800">{l}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Full address <span className="text-rose-500">*</span></label>
                  <textarea
                    required
                    rows={3}
                    value={form.address}
                    onChange={(e) => onChange('address', e.target.value)}
                    placeholder="Street, area, city, PIN"
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Min guests</label>
                    <input
                      type="number"
                      min={0}
                      value={form.capacityMin}
                      onChange={(e) => onChange('capacityMin', e.target.value)}
                      placeholder="e.g. 200"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Max guests</label>
                    <input
                      type="number"
                      min={0}
                      value={form.capacityMax}
                      onChange={(e) => onChange('capacityMax', e.target.value)}
                      placeholder="e.g. 1200"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Amenities / Services offered</label>
                  <input
                    type="text"
                    value={form.amenities}
                    onChange={(e) => onChange('amenities', e.target.value)}
                    placeholder="A/C hall, catering, parking, bride & groom rooms, stage decor"
                    className={inputClass}
                  />
                  <p className="text-xs text-warm-500 mt-1">Comma-separated list</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Open hours</label>
                    <input
                      type="text"
                      value={form.hours}
                      onChange={(e) => onChange('hours', e.target.value)}
                      placeholder="e.g. 6 am to 11 pm"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone <span className="text-rose-500">*</span></label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => onChange('phone', e.target.value)}
                      placeholder="+91 80 ..."
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => onChange('email', e.target.value)}
                      placeholder="hello@mandapam.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Website</label>
                    <input
                      type="text"
                      value={form.website}
                      onChange={(e) => onChange('website', e.target.value)}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>About the venue</label>
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) => onChange('description', e.target.value)}
                    placeholder="What makes your mandapam special? Architecture, surroundings, special facilities…"
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={goBack}
                    className="px-6 py-2.5 rounded-full border-2 border-warm-300 text-warm-700 hover:bg-cream-100 text-sm font-bold tracking-[0.12em] uppercase transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-7 py-2.5 rounded-full bg-gold-400 hover:bg-gold-300 disabled:opacity-60 disabled:cursor-not-allowed text-maroon-900 text-sm font-bold tracking-[0.15em] uppercase ring-2 ring-gold-300/50 transition-all shadow-md"
                  >
                    {submitting ? 'Submitting…' : 'Submit for review'}
                  </button>
                </div>
              </form>
            )}
          </div>

          <p className="text-center text-sm text-warm-500 mt-6">
            Issues with the form? Email{' '}
            <a href="mailto:partners@shubhmandap.in" className="text-maroon-700 hover:underline font-semibold">
              partners@shubhmandap.in
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
