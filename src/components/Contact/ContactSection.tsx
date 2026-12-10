import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  ExternalLink,
} from 'lucide-react';
import {
  schoolConfig,
  isPhoneConfigured,
  isWhatsAppConfigured,
  isEmailConfigured,
  openWhatsApp,
  sendEmail,
} from '../../config/schoolConfig';
import { ScrollReveal } from '../Animations/MotionPrimitives';

interface FormState {
  parentName: string;
  childName: string;
  childAge: string;
  phone: string;
  email: string;
  program: string;
  message: string;
  contactMethod: 'whatsapp' | 'email';
}

interface FormErrors {
  parentName?: string;
  childName?: string;
  childAge?: string;
  phone?: string;
  email?: string;
  program?: string;
}

const initialForm: FormState = {
  parentName: '',
  childName: '',
  childAge: '',
  phone: '',
  email: '',
  program: 'Play Group',
  message: '',
  contactMethod: 'whatsapp',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [configWarning, setConfigWarning] = useState<string | null>(null);

  const phoneReady = isPhoneConfigured();
  const whatsappReady = isWhatsAppConfigured();
  const emailReady = isEmailConfigured();

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.parentName.trim()) {
      nextErrors.parentName = 'Please enter your name.';
    }
    if (!form.childName.trim()) {
      nextErrors.childName = "Please enter your child's name.";
    }
    if (!form.childAge.trim()) {
      nextErrors.childAge = "Please enter your child's age.";
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?\d{10,13}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.program.trim()) {
      nextErrors.program = 'Please select a program.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedNotice(null);
    setConfigWarning(null);

    if (!validate()) return;

    const summaryText = [
      `Hello Nistal Pre School Team,`,
      ``,
      `I would like to make an admission enquiry:`,
      `• Parent Name: ${form.parentName.trim()}`,
      `• Child Name: ${form.childName.trim()}`,
      `• Child Age: ${form.childAge.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Email: ${form.email.trim()}`,
      `• Interested Program: ${form.program}`,
      form.message.trim() ? `• Message: ${form.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    if (form.contactMethod === 'whatsapp') {
      if (!whatsappReady) {
        setConfigWarning(
          'WhatsApp number is not configured yet in src/config/schoolConfig.ts. Please configure WHATSAPP_NUMBER to launch WhatsApp.'
        );
        return;
      }
      openWhatsApp(summaryText);
      setSubmittedNotice(
        'Your enquiry details have been prepared and opened in WhatsApp. Please send the message there to connect with our team.'
      );
    } else {
      if (!emailReady) {
        setConfigWarning(
          'Official email address is not configured yet in src/config/schoolConfig.ts. Please configure EMAIL_ADDRESS to open your email client.'
        );
        return;
      }
      sendEmail(`Admission Enquiry - ${form.childName.trim()} (${form.program})`, summaryText);
      setSubmittedNotice(
        'Your enquiry details have been prepared in your email app. Please click send to reach our team.'
      );
    }
  };

  return (
    <section id="contact" className="bg-[#FFF7E8]/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#FFE58A]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#344054]">
            Contact &amp; Enquiries
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#344054] sm:text-4xl">
            Visit or Connect With Us
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#667085]">
            We&apos;d love to hear from you. Reach out to Nistal Pre School in Chellikere, Kalyan
            Nagar, Bengaluru.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Contact Details + Map */}
          <ScrollReveal direction="left" className="lg:col-span-5 space-y-6">
            <div className="rounded-[2rem] bg-white p-7 shadow-sm border border-[#344054]/8 space-y-6">
              <div>
                <h3 className="font-heading text-2xl font-extrabold text-[#344054]">
                  {schoolConfig.schoolName}
                </h3>
                <p className="mt-1 text-sm text-[#667085]">
                  Chellikere, Kalyan Nagar, Bengaluru
                </p>
              </div>

              <div className="space-y-4 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7E8] text-[#344054]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#344054]">Address</p>
                    <p className="mt-0.5 text-[#667085] leading-relaxed">
                      {schoolConfig.address}
                    </p>
                    <a
                      href={schoolConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#344054] underline decoration-[#FFE58A] decoration-2 underline-offset-4 hover:text-[#1f2937]"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFE58A]/60 text-[#344054]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#344054]">Phone</p>
                    {phoneReady ? (
                      <a
                        href={`tel:${schoolConfig.phoneNumber}`}
                        className="mt-0.5 inline-block text-[#667085] hover:text-[#344054] underline"
                      >
                        {schoolConfig.phoneNumber}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#667085]">
                        {schoolConfig.phoneNumber} (Configure in schoolConfig.ts)
                      </p>
                    )}
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9EBD6]/70 text-[#344054]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#344054]">WhatsApp</p>
                    {whatsappReady ? (
                      <button
                        type="button"
                        onClick={() =>
                          openWhatsApp(
                            'Hello Nistal Pre School, I would like to enquire about admissions.'
                          )
                        }
                        className="mt-0.5 text-[#344054] underline hover:text-[#1f2937] cursor-pointer"
                      >
                        Chat on WhatsApp
                      </button>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#667085]">
                        {schoolConfig.whatsappNumber} (Configure in schoolConfig.ts)
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BDE7F5]/70 text-[#344054]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#344054]">Email</p>
                    {emailReady ? (
                      <a
                        href={`mailto:${schoolConfig.emailAddress}`}
                        className="mt-0.5 inline-block text-[#667085] hover:text-[#344054] underline"
                      >
                        {schoolConfig.emailAddress}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#667085]">
                        {schoolConfig.emailAddress} (Configure in schoolConfig.ts)
                      </p>
                    )}
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFB9A8]/50 text-[#344054]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#344054]">
                      Opening Hours{' '}
                      <span className="text-xs font-normal text-[#667085]">
                        ({schoolConfig.openingHours.note})
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-[#667085]">
                      {schoolConfig.openingHours.weekdays}
                    </p>
                    <p className="text-xs text-[#667085]">
                      {schoolConfig.openingHours.saturday}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-[2rem] bg-white p-2 shadow-sm border border-[#344054]/8">
              <iframe
                title="Nistal Pre School Location Map - Chellikere, Kalyan Nagar, Bengaluru"
                src={schoolConfig.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full rounded-[1.5rem] border-0"
                allowFullScreen
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Frontend-only Enquiry Form */}
          <ScrollReveal direction="right" className="lg:col-span-7">
            <div
              id="enquiry-form"
              className="rounded-[2rem] bg-white p-7 sm:p-10 shadow-sm border border-[#344054]/8"
            >
              <h3 className="font-heading text-2xl font-extrabold text-[#344054]">
                Send an Admission Enquiry
              </h3>
              <p className="mt-2 text-sm text-[#667085]">
                Fill in your details below and choose whether to send your enquiry via WhatsApp
                or Email.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-sm font-semibold text-[#344054]"
                    >
                      Parent Name <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#FFFDF7] px-4 py-3 text-sm text-[#344054] placeholder:text-[#98A2B3] focus:border-[#344054] focus:outline-none focus:ring-2 focus:ring-[#FFE58A]"
                    />
                    {errors.parentName && (
                      <p className="mt-1 text-xs text-[#E11D48]">{errors.parentName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="childName"
                      className="block text-sm font-semibold text-[#344054]"
                    >
                      Child Name <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="childName"
                      type="text"
                      value={form.childName}
                      onChange={(e) => setForm({ ...form, childName: e.target.value })}
                      placeholder="Child's name"
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#FFFDF7] px-4 py-3 text-sm text-[#344054] placeholder:text-[#98A2B3] focus:border-[#344054] focus:outline-none focus:ring-2 focus:ring-[#FFE58A]"
                    />
                    {errors.childName && (
                      <p className="mt-1 text-xs text-[#E11D48]">{errors.childName}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="childAge"
                      className="block text-sm font-semibold text-[#344054]"
                    >
                      Child Age <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="childAge"
                      type="text"
                      value={form.childAge}
                      onChange={(e) => setForm({ ...form, childAge: e.target.value })}
                      placeholder="e.g., 3 years"
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#FFFDF7] px-4 py-3 text-sm text-[#344054] placeholder:text-[#98A2B3] focus:border-[#344054] focus:outline-none focus:ring-2 focus:ring-[#FFE58A]"
                    />
                    {errors.childAge && (
                      <p className="mt-1 text-xs text-[#E11D48]">{errors.childAge}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="program"
                      className="block text-sm font-semibold text-[#344054]"
                    >
                      Interested Program <span className="text-[#E11D48]">*</span>
                    </label>
                    <select
                      id="program"
                      value={form.program}
                      onChange={(e) => setForm({ ...form, program: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#FFFDF7] px-4 py-3 text-sm text-[#344054] focus:border-[#344054] focus:outline-none focus:ring-2 focus:ring-[#FFE58A]"
                    >
                      {schoolConfig.programs.map((prog) => (
                        <option key={prog.id} value={prog.name}>
                          {prog.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#344054]"
                    >
                      Phone Number <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#FFFDF7] px-4 py-3 text-sm text-[#344054] placeholder:text-[#98A2B3] focus:border-[#344054] focus:outline-none focus:ring-2 focus:ring-[#FFE58A]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#E11D48]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-[#344054]"
                    >
                      Email Address <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="parent@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#FFFDF7] px-4 py-3 text-sm text-[#344054] placeholder:text-[#98A2B3] focus:border-[#344054] focus:outline-none focus:ring-2 focus:ring-[#FFE58A]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#E11D48]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#344054]"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Any questions or preferred time to connect?"
                    className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#FFFDF7] px-4 py-3 text-sm text-[#344054] placeholder:text-[#98A2B3] focus:border-[#344054] focus:outline-none focus:ring-2 focus:ring-[#FFE58A]"
                  />
                </div>

                {/* Preferred Contact Method */}
                <div>
                  <span className="block text-sm font-semibold text-[#344054]">
                    Preferred Contact Method
                  </span>
                  <div className="mt-2.5 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, contactMethod: 'whatsapp' })}
                      className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                        form.contactMethod === 'whatsapp'
                          ? 'border-[#25D366] bg-[#EFFAF3] text-[#344054]'
                          : 'border-[#E5E7EB] bg-white text-[#667085] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setForm({ ...form, contactMethod: 'email' })}
                      className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                        form.contactMethod === 'email'
                          ? 'border-[#38BDF8] bg-[#EEF9FD] text-[#344054]'
                          : 'border-[#E5E7EB] bg-white text-[#667085] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <Mail className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                      <span>Email</span>
                    </button>
                  </div>
                </div>

                {configWarning && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl bg-[#FFF2EE] p-4 text-sm text-[#344054] border border-[#FFB9A8]"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 text-[#E11D48]" aria-hidden="true" />
                    <p>{configWarning}</p>
                  </div>
                )}

                {submittedNotice && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl bg-[#EFFAF3] p-4 text-sm text-[#344054] border border-[#C9EBD6]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A34A]" aria-hidden="true" />
                    <p>{submittedNotice}</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#344054] px-6 py-4 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#1f2937] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] focus-visible:ring-offset-2 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {form.contactMethod === 'whatsapp'
                      ? 'Continue to WhatsApp'
                      : 'Prepare Email Enquiry'}
                  </span>
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

