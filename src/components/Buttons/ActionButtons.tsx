import { MessageCircle, Phone, Mail, AlertCircle } from 'lucide-react';
import {
  isWhatsAppConfigured,
  isPhoneConfigured,
  isEmailConfigured,
  openWhatsApp,
  callSchool,
  sendEmail,
} from '../../config/schoolConfig';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export function WhatsAppButton({
  message = 'Hello Nistal Pre School, I would like to enquire about admissions.',
  label = 'Enquire on WhatsApp',
  className = '',
  variant = 'primary',
}: WhatsAppButtonProps) {
  const configured = isWhatsAppConfigured();

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] focus-visible:ring-offset-2';

  const variants = {
    primary: configured
      ? 'bg-[#25D366] text-white shadow-md hover:bg-[#1fb858] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
      : 'bg-[#E5E7EB] text-[#667085] cursor-not-allowed',
    secondary: configured
      ? 'bg-[#C9EBD6] text-[#344054] shadow-sm hover:bg-[#b5e4c7] hover:-translate-y-0.5 cursor-pointer'
      : 'bg-[#E5E7EB] text-[#667085] cursor-not-allowed',
    outline: configured
      ? 'border-2 border-[#344054]/15 bg-white/90 text-[#344054] hover:border-[#25D366] hover:bg-[#EFFAF3] cursor-pointer'
      : 'border-2 border-[#E5E7EB] bg-[#F9FAFB] text-[#667085] cursor-not-allowed',
  };

  return (
    <div className="inline-flex flex-col items-start">
      <button
        type="button"
        disabled={!configured}
        onClick={() => openWhatsApp(message)}
        title={
          configured
            ? 'Chat with Nistal Pre School on WhatsApp'
            : 'WhatsApp number not configured yet in src/config/schoolConfig.ts'
        }
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>
      {!configured && (
        <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#667085]">
          <AlertCircle className="h-3.5 w-3.5 text-[#FFB9A8]" aria-hidden="true" />
          Configure WhatsApp number in schoolConfig.ts
        </span>
      )}
    </div>
  );
}

interface CallButtonProps {
  label?: string;
  className?: string;
}

export function CallButton({ label = 'Call the School', className = '' }: CallButtonProps) {
  const configured = isPhoneConfigured();

  return (
    <div className="inline-flex flex-col items-start">
      <button
        type="button"
        disabled={!configured}
        onClick={() => callSchool()}
        title={
          configured
            ? 'Call Nistal Pre School'
            : 'Phone number not configured yet in src/config/schoolConfig.ts'
        }
        className={`inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] focus-visible:ring-offset-2 ${
          configured
            ? 'bg-[#FFE58A] text-[#344054] shadow-sm hover:bg-[#ffd95c] hover:-translate-y-0.5 cursor-pointer'
            : 'bg-[#E5E7EB] text-[#667085] cursor-not-allowed'
        } ${className}`}
      >
        <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>
      {!configured && (
        <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#667085]">
          <AlertCircle className="h-3.5 w-3.5 text-[#FFB9A8]" aria-hidden="true" />
          Configure phone number in schoolConfig.ts
        </span>
      )}
    </div>
  );
}

interface EmailButtonProps {
  subject?: string;
  body?: string;
  label?: string;
  className?: string;
}

export function EmailButton({
  subject = 'Admission Enquiry - Nistal Pre School',
  body = 'Hello Nistal Pre School Team,\n\nI would like to enquire about your preschool programs.',
  label = 'Send an Email',
  className = '',
}: EmailButtonProps) {
  const configured = isEmailConfigured();

  return (
    <div className="inline-flex flex-col items-start">
      <button
        type="button"
        disabled={!configured}
        onClick={() => sendEmail(subject, body)}
        title={
          configured
            ? 'Send an email to Nistal Pre School'
            : 'Email address not configured yet in src/config/schoolConfig.ts'
        }
        className={`inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] focus-visible:ring-offset-2 ${
          configured
            ? 'bg-[#BDE7F5] text-[#344054] shadow-sm hover:bg-[#a3dcf0] hover:-translate-y-0.5 cursor-pointer'
            : 'bg-[#E5E7EB] text-[#667085] cursor-not-allowed'
        } ${className}`}
      >
        <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>
      {!configured && (
        <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#667085]">
          <AlertCircle className="h-3.5 w-3.5 text-[#FFB9A8]" aria-hidden="true" />
          Configure email in schoolConfig.ts
        </span>
      )}
    </div>
  );
}

