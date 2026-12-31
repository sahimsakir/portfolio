import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '@/constants';
import { personal } from '@/data/resume';
import type { ContactFormData } from '@/types';

/**
 * Sends the message through EmailJS. If EmailJS isn't configured, opens the visitor's
 * email app with the message filled in instead.
 */
export async function sendContactMessage(data: ContactFormData): Promise<'sent' | 'mailto'> {
  const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;

  if (!serviceId || !templateId || !publicKey) {
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    return 'mailto';
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      from_name: data.name,
      from_email: data.email,
      subject: data.subject,
      message: data.message,
    },
    { publicKey }
  );
  return 'sent';
}
