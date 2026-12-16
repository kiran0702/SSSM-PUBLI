import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { COMPANY } from '../data/content';
import { ENQUIRY_TYPES, enquirySchema, type EnquiryInput } from '../lib/enquirySchema';
import { sendEnquiry } from '../lib/emailjs';

const inputClass =
  'mt-1 w-full rounded-md border border-ink/20 bg-paper px-3 py-2 focus:border-gold';
const errorClass = 'mt-1 text-sm text-red-700';

export default function Contact() {
  const [params] = useSearchParams();
  const presetType = ENQUIRY_TYPES.find((t) => t === params.get('type'));
  const presetEdition = params.get('edition') ?? '';

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      enquiryType: presetType ?? 'General Enquiry',
      edition: presetEdition,
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values: EnquiryInput) => {
    setStatus('idle');
    try {
      await sendEnquiry(values);
      setStatus('success');
      reset();
    } catch (err) {
      setStatus('error');
      setServerMessage(
        err instanceof Error && err.message
          ? err.message
          : 'Your enquiry could not be sent. Please try again or email sssmpublications@gmail.com.',
      );
    }
  };

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-[1fr_1.4fr]">
      <Seo title="Contact Us" description="Contact SSSM Publications in Chennai. Send book, language edition, bulk order, author or publishing enquiries." />

      <div>
        <h1 className="text-4xl">Contact Us</h1>
        <p className="mt-4 text-ink/80">Send an enquiry about our books, language editions, bulk orders, authors or publishing.</p>
        <address className="mt-8 not-italic text-ink/80">
          {COMPANY.addressLines.map((line) => <div key={line}>{line}</div>)}
        </address>
        <p className="mt-4">
          Email: <a className="text-gold underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
      </div>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-xl border border-ink/10 bg-mist/40 p-6 md:p-8" aria-label="Enquiry form">
        {/* Honeypot: hidden from people, visible to bots. */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>Leave this field empty<input tabIndex={-1} autoComplete="off" {...register('website')} /></label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="text-sm font-medium">Full Name *</label>
            <input id="name" className={inputClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} />
            {errors.name && <p id="name-error" role="alert" className={errorClass}>{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
            <input id="email" type="email" className={inputClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} />
            {errors.email && <p id="email-error" role="alert" className={errorClass}>{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="text-sm font-medium">Phone Number (optional)</label>
            <input id="phone" type="tel" className={inputClass} aria-invalid={!!errors.phone} {...register('phone')} />
            {errors.phone && <p role="alert" className={errorClass}>{errors.phone.message}</p>}
          </div>
          <div>
            <label htmlFor="enquiryType" className="text-sm font-medium">Enquiry Type *</label>
            <select id="enquiryType" className={inputClass} {...register('enquiryType')}>
              {ENQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.enquiryType && <p role="alert" className={errorClass}>{errors.enquiryType.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="text-sm font-medium">Subject *</label>
          <input id="subject" className={inputClass} aria-invalid={!!errors.subject} {...register('subject')} />
          {errors.subject && <p role="alert" className={errorClass}>{errors.subject.message}</p>}
        </div>

        <div>
          <label htmlFor="edition" className="text-sm font-medium">Language Edition (optional)</label>
          <input id="edition" className={inputClass} {...register('edition')} />
        </div>

        <div>
          <label htmlFor="message" className="text-sm font-medium">Message *</label>
          <textarea id="message" rows={6} className={inputClass} aria-invalid={!!errors.message} {...register('message')} />
          {errors.message && <p role="alert" className={errorClass}>{errors.message.message}</p>}
        </div>

        {status === 'success' && (
          <p role="status" className="rounded-md bg-green-50 p-3 text-green-900">
            Thank you. Your enquiry has been sent. We will reply to the email address you provided.
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="rounded-md bg-red-50 p-3 text-red-900">{serverMessage}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-night px-6 py-3 text-paper hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Sending…' : 'Send Enquiry'}
        </button>
      </form>
    </section>
  );
}
