import emailjs from '@emailjs/browser';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getEmailJsConfig() {
  const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim();
  const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
  const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim();
  return { serviceId, templateId, publicKey };
}

function formatIstTimestamp(date = new Date()) {
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
  return `${formatted} IST`;
}

export function isEmailJsConfigured() {
  const { serviceId, templateId, publicKey } = getEmailJsConfig();
  return Boolean(serviceId && templateId && publicKey);
}

/**
 * Send a portfolio inquiry via EmailJS using template variables:
 * name, email, message, time, and reply_to.
 */
export async function sendPortfolioEmail({ name, email, subject, message }) {
  const { serviceId, templateId, publicKey } = getEmailJsConfig();

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      'EmailJS credentials are not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to .env.'
    );
  }

  const trimmedName = String(name || '').trim();
  const trimmedEmail = String(email || '').trim();
  const trimmedMessage = String(message || '').trim();
  const trimmedSubject = String(subject || '').trim();

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    throw new Error('Please fill in your name, email, and message.');
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  const templateParams = {
    name: trimmedName,
    email: trimmedEmail,
    message: trimmedMessage,
    time: formatIstTimestamp(),
    reply_to: trimmedEmail,
    ...(trimmedSubject ? { subject: trimmedSubject } : {}),
  };

  return emailjs.send(serviceId, templateId, templateParams, { publicKey });
}
