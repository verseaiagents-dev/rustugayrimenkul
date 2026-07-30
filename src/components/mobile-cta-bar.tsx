import { brand } from '@/data/site';
import { PhoneIcon, SearchIcon, WhatsAppIcon } from './icons';

const items = [
  { href: '#portfoy', label: 'İlanlar', Icon: SearchIcon, external: false },
  { href: brand.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon, external: true },
  { href: brand.mobilePhoneHref, label: 'Ara', Icon: PhoneIcon, external: false },
];

export function MobileCtaBar() {
  return (
    <nav
      aria-label="Hızlı iletişim"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-navy-950/95 backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="grid grid-cols-3">
        {items.map(({ href, label, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex min-h-14 flex-col items-center justify-center gap-1 py-2.5 text-white/80 transition-colors active:text-cyan-400"
            >
              <Icon className="h-5 w-5" />
              <span className="font-condensed text-[10px] font-semibold tracking-[0.14em] uppercase">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
