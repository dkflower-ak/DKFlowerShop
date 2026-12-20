import { MessageCircle } from 'lucide-react'; import {whatsappUrl} from '@/lib/whatsapp';
export function WhatsAppFloat(){return <a className="whatsapp-float" href={whatsappUrl('Hello DK Flower Shop, I would like to enquire about flowers.')} target="_blank" rel="noreferrer" aria-label="Chat with DK Flower Shop on WhatsApp"><MessageCircle size={21}/><span>Let’s chat</span></a>}
