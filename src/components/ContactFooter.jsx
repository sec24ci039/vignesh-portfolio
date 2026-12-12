import { useState } from 'react';
import {
  ArrowUp,
  Copy,
  Check,
  Phone,
  Mail,
  ArrowUpRight,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { isEmailJsConfigured, sendPortfolioEmail } from '../services/emailService';
import profilePhoto from '../assets/profile.jpg';
import profileLightPhoto from '../assets/profile-light.png';
import ElectricBorder from './ElectricBorder';
import StarBorder from './StarBorder';

export default function ContactFooter({ isDark = true }) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const emailJsReady = isEmailJsConfigured();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const body = `From: ${formData.name || 'Portfolio Visitor'} (${formData.email || 'no-reply'})\n\n${
      formData.message
    }`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Contact Inquiry'
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ type: 'sending', text: 'Sending message…' });
    try {
      await sendPortfolioEmail({
        name: trimmedName,
        email: trimmedEmail,
        subject: formData.subject.trim(),
        message: trimmedMessage,
      });
      setStatus({
        type: 'success',
        text: `Message sent successfully to ${PROFILE.email}!`,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err?.text || err?.message || 'Unable to send right now. Please try email directly.',
      });
    }
  };

  return (
    <footer id="contact" className="px-5 sm:px-8 lg:px-10 pt-10 pb-8 max-w-[1440px] mx-auto">
      {/* Top-right Go to top */}
      <div className="flex justify-end mb-6">
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#323232] dark:text-white underline underline-offset-4 hover:text-black dark:hover:text-[#8481f8] transition-colors"
        >
          <span>Go to top</span>
          <ArrowUp className="w-4 h-4 p-0.5 bg-[#fedc00] text-[#323232] rounded-xs dark:bg-transparent dark:p-0 dark:text-[#7163f1]" />
        </a>
      </div>

      {/* Glossy Curved EmailJS Direct Message Form with ElectricBorder */}
      <ElectricBorder
        color={isDark ? '#8481f8' : '#323232'}
        glowColor={isDark ? '#7163f1' : '#fedc00'}
        speed={1}
        chaos={0.5}
        spread={0.6}
        strands={3}
        thickness={1.5}
        borderRadius={24}
        theme={isDark ? 'dark' : 'light'}
        className="mb-10"
      >
        <div className="bg-[#323232] dark:bg-[#18181b] gloss-dark border border-[#323232] dark:border-white/15 rounded-3xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-block px-3 py-1 rounded-lg bg-[#fedc00] text-[#323232] dark:bg-[#241b4b] dark:text-[#8481f8] gloss-chip text-[11px] font-mono font-semibold uppercase tracking-wider">
              EMAILJS DIRECT INBOX
            </span>
            <h2 className="font-display font-light text-3xl sm:text-4xl text-white leading-tight">
              Get in Touch
            </h2>
            <p className="text-sm text-[#d4d4d4] dark:text-[#bbbac0] leading-relaxed">
              If you have any questions or project-related enquiries, please feel free to contact me using the form below or email me at{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#fedc00] dark:text-[#8481f8] underline underline-offset-4"
              >
                {PROFILE.email}
              </a>
              .
            </p>
            {!emailJsReady && (
              <p className="text-xs font-mono text-[#fedc00]/90 dark:text-[#8481f8] bg-black/35 border border-white/10 rounded-xl p-3">
                Note: Add your EmailJS keys (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`,
                `VITE_EMAILJS_PUBLIC_KEY`) in `.env` to activate live browser delivery.
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="emailjs-name"
                  className="block text-xs font-mono uppercase tracking-wider text-[#d4d4d4] dark:text-[#85838e] mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="emailjs-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#242424] dark:bg-black/85 border border-white/15 text-sm text-white placeholder:text-[#85838e] focus:outline-none focus:border-[#fedc00] dark:focus:border-[#7163f1]"
                />
              </div>

              <div>
                <label
                  htmlFor="emailjs-email"
                  className="block text-xs font-mono uppercase tracking-wider text-[#d4d4d4] dark:text-[#85838e] mb-1.5"
                >
                  Your Email *
                </label>
                <input
                  id="emailjs-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#242424] dark:bg-black/85 border border-white/15 text-sm text-white placeholder:text-[#85838e] focus:outline-none focus:border-[#fedc00] dark:focus:border-[#7163f1]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="emailjs-subject"
                className="block text-xs font-mono uppercase tracking-wider text-[#d4d4d4] dark:text-[#85838e] mb-1.5"
              >
                Subject
              </label>
              <input
                id="emailjs-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#242424] dark:bg-black/85 border border-white/15 text-sm text-white placeholder:text-[#85838e] focus:outline-none focus:border-[#fedc00] dark:focus:border-[#7163f1]"
              />
            </div>

            <div>
              <label
                htmlFor="emailjs-message"
                className="block text-xs font-mono uppercase tracking-wider text-[#d4d4d4] dark:text-[#85838e] mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="emailjs-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 rounded-xl bg-[#242424] dark:bg-black/85 border border-white/15 text-sm text-white placeholder:text-[#85838e] focus:outline-none focus:border-[#fedc00] dark:focus:border-[#7163f1] resize-y"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl text-xs font-medium border ${
                  status.type === 'success'
                    ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                    : status.type === 'error'
                      ? 'bg-rose-500/15 border-rose-400/30 text-rose-200'
                      : 'bg-white/5 border-white/15 text-[#e0e0e0]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {status.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {status.type === 'error' && <AlertCircle className="w-4 h-4 shrink-0" />}
                  {status.type === 'sending' && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
                  <span>{status.text}</span>
                </span>

                {status.type === 'error' && (
                  <a
                    href={buildMailtoHref()}
                    className="underline underline-offset-4 text-[#fedc00] dark:text-[#8481f8] font-semibold"
                  >
                    Open Email App instead →
                  </a>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href={buildMailtoHref()}
                className="text-xs font-mono text-[#c7c7c7] dark:text-[#85838e] hover:text-[#fedc00] dark:hover:text-[#8481f8] underline underline-offset-4"
              >
                Or compose in email app
              </a>

              <StarBorder
                as="button"
                type="submit"
                disabled={status.type === 'sending'}
                radius={9999}
                stars={1}
                sparkle
                duration={3.5}
                thickness={1}
                theme={isDark ? 'dark' : 'light'}
                color={isDark ? '#ffffff' : '#323232'}
                trailColor={isDark ? '#8481f8' : '#323232'}
                backgroundColor="transparent"
                borderColor="rgba(255,255,255,0.28)"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#fedc00] text-[#323232] hover:bg-white dark:bg-[#7163f1] dark:text-black dark:hover:bg-[#8481f8] gloss-accent font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                {status.type === 'sending' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>{status.type === 'sending' ? 'Sending…' : 'Send via EmailJS'}</span>
              </StarBorder>
            </div>
          </form>
        </div>
        </div>
      </ElectricBorder>

      {/* Signature C-Shaped / Notched Vivid Yellow (#fedc00) / Electric Violet (#7163f1) Block */}
      <div className="relative bg-[#fedc00] dark:bg-[#7163f1] gloss-accent rounded-3xl py-10 sm:py-14 lg:w-[85%]">
        {/* Horizontal Dark Gray (#323232) / Black (#000000) cutout from the right */}
        <div className="bg-[#323232] dark:bg-black/95 gloss-dark rounded-2xl py-7 sm:py-9 px-6 sm:px-10 ml-6 sm:ml-16 lg:ml-24 -mr-0 lg:-mr-24 flex flex-wrap items-center gap-3 sm:gap-4 border border-white/15">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-wrap items-center gap-3 font-display text-2xl sm:text-4xl text-white hover:text-[#fedc00] dark:hover:text-[#8481f8] transition-colors"
          >
            <span>Connect with</span>
            <img
              src={profileLightPhoto}
              alt={PROFILE.name}
              className="block dark:hidden w-11 h-11 sm:w-14 sm:h-14 rounded-full object-cover object-top bg-[#e5e5e5] ring-2 ring-[#fedc00]"
            />
            <img
              src={profilePhoto}
              alt={PROFILE.name}
              className="hidden dark:block w-11 h-11 sm:w-14 sm:h-14 rounded-full object-cover object-top bg-black ring-2 ring-[#7163f1]"
            />
            <span>{PROFILE.name}</span>
          </a>
        </div>

        {/* Email, Phone & GitHub Links Strip */}
        <div className="mt-8 px-6 sm:px-16 lg:px-24 flex flex-col items-start sm:items-center gap-3 text-[#323232] dark:text-black">
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-semibold">
            <span>Call or text me at</span>
            <StarBorder
              as="a"
              href={`tel:${PROFILE.phone}`}
              radius={9999}
              duration={4}
              thickness={1}
              theme={isDark ? 'dark' : 'light'}
              color={isDark ? '#7163f1' : '#fedc00'}
              backgroundColor="transparent"
              borderColor="rgba(0,0,0,0.15)"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#323232] text-[#fedc00] hover:bg-black dark:bg-[#e0e3ff]/75 dark:hover:bg-white dark:text-black font-mono text-xs font-bold tracking-wide transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{PROFILE.phone}</span>
            </StarBorder>

            <StarBorder
              as="a"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              radius={9999}
              duration={4.5}
              thickness={1}
              theme={isDark ? 'dark' : 'light'}
              color={isDark ? '#8481f8' : '#323232'}
              backgroundColor="transparent"
              borderColor="rgba(0,0,0,0.15)"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-[#323232] hover:bg-[#323232] hover:text-[#fedc00] dark:bg-black dark:text-white dark:hover:bg-[#18181b] font-mono text-xs font-bold tracking-wide transition-colors"
            >
              <span>GITHUB (@SEC24CI039)</span>
              <ArrowUpRight className="w-3.5 h-3.5 dark:text-[#8481f8]" />
            </StarBorder>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-semibold">
            <span>Prefer email? Drop me a message at</span>
            <div className="inline-flex items-center gap-1.5">
              <StarBorder
                as="a"
                href={`mailto:${PROFILE.email}`}
                radius={9999}
                duration={4.2}
                thickness={1}
                theme={isDark ? 'dark' : 'light'}
                color={isDark ? '#7163f1' : '#fedc00'}
                backgroundColor="transparent"
                borderColor="rgba(0,0,0,0.15)"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#323232] text-white hover:text-[#fedc00] dark:bg-[#e0e3ff]/75 dark:hover:bg-white dark:text-black font-mono text-xs font-bold tracking-wide transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PROFILE.email}</span>
              </StarBorder>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-full bg-[#323232] text-[#fedc00] hover:bg-black dark:bg-[#e0e3ff]/75 dark:hover:bg-white dark:text-black transition-colors cursor-pointer"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-700" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Metadata Row */}
      <div className="mt-8 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-wider text-[#5a5a5a] dark:text-[#85838e]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 text-[#323232] dark:text-white font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#fedc00] border border-[#323232] dark:border-none dark:bg-[#7163f1]" />
            BASED IN {PROFILE.location.toUpperCase()} {PROFILE.timezone}
          </span>
          <span>© {PROFILE.name.toUpperCase()}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#323232] dark:text-white hover:bg-[#fedc00] dark:hover:bg-transparent dark:hover:text-[#8481f8] px-1 -mx-1 transition-colors font-semibold"
          >
            GitHub
          </a>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="text-[#323232] dark:text-white hover:bg-[#fedc00] dark:hover:bg-transparent dark:hover:text-[#8481f8] px-1 -mx-1 transition-colors font-semibold"
          >
            Resume PDF
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#323232] dark:text-white hover:bg-[#fedc00] dark:hover:bg-transparent dark:hover:text-[#8481f8] px-1 -mx-1 transition-colors font-semibold"
          >
            Visit my LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
