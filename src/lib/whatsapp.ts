import { site } from '../data/site';

export function whatsappUrl(message = site.whatsapp.message): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
