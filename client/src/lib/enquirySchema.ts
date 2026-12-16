import { z } from 'zod';

export const ENQUIRY_TYPES = [
  'Book Enquiry',
  'Language Edition Enquiry',
  'Bulk Orders',
  'Author Enquiry',
  'Publishing Enquiry',
  'General Enquiry',
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(100, 'Name is too long'),
  email: z.string().trim().email('Please enter a valid email address').max(254),
  phone: z
    .string()
    .trim()
    .max(20, 'Phone number is too long')
    .refine((v) => v === '' || /^\+?[0-9\s-]{7,20}$/.test(v), 'Enter a valid phone number'),
  subject: z.string().trim().min(3, 'Subject is too short').max(150, 'Subject is too long'),
  enquiryType: z.enum(ENQUIRY_TYPES, { errorMap: () => ({ message: 'Select an enquiry type' }) }),
  edition: z.string().max(60).optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message must be under 2000 characters'),
  // Honeypot: real visitors never fill this in. Bots often do.
  website: z.string().max(0),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
