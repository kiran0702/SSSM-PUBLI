import emailjs from '@emailjs/browser';
import type { EnquiryInput } from './enquirySchema';

const STORAGE_KEY = 'sssm_last_enquiry';
const COOLDOWN_MS = 60_000;

export async function sendEnquiry(values: EnquiryInput): Promise<void> {
  if (values.website) return;

  const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;
  if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
    throw new Error('The enquiry service is not connected yet. Please email sssmpublications@gmail.com directly.');
  }

  let lastEnquiryAt: string | null = null;
  try {
    lastEnquiryAt = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Continue when browser storage is unavailable.
  }

  const lastEnquiryTimestamp = lastEnquiryAt ? Date.parse(lastEnquiryAt) : Number.NaN;
  if (Number.isFinite(lastEnquiryTimestamp) && Date.now() - lastEnquiryTimestamp < COOLDOWN_MS) {
    throw new Error('Please wait a minute before sending another enquiry.');
  }

  const sentAt = new Date().toISOString();
  const params = {
    from_name: values.name,
    reply_to: values.email,
    name: values.name,
    email: values.email,
    phone: values.phone || 'Not provided',
    subject: values.subject,
    enquiry_type: values.enquiryType,
    edition: values.edition || 'Not specified',
    message: values.message,
    sent_at: sentAt,
    time: sentAt,
  };

  const res = await emailjs.send(
    VITE_EMAILJS_SERVICE_ID,
    VITE_EMAILJS_TEMPLATE_ID,
    params,
    { publicKey: VITE_EMAILJS_PUBLIC_KEY },
  );
  if (res.status !== 200) {
    throw new Error('Your enquiry could not be sent. Please try again or email sssmpublications@gmail.com.');
  }

  try {
    localStorage.setItem(STORAGE_KEY, new Date().toISOString());
  } catch {
    // The enquiry was sent; browser storage is only used to enforce the cooldown.
  }
}
