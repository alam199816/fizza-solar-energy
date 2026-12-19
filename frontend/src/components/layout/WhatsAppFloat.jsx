import { MessageCircle } from 'lucide-react'
import { waLink } from '../../utils/whatsapp'
export default function WhatsAppFloat() {
  return <a href={waLink()} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:scale-110"><MessageCircle /></a>
}
