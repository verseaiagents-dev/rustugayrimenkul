import { brand, categories, nav } from '@/data/site';
import { MailIcon, PhoneIcon, PinIcon } from './icons';

const legal = [
  { label: 'KVKK Aydınlatma Metni', href: '#kvkk' },
  { label: 'Gizlilik Politikası', href: '#gizlilik' },
  { label: 'Çerez Politikası', href: '#cerez' },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-page grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold tracking-[0.14em]">{brand.name}</p>
          <p className="mt-1 font-condensed text-[10px] tracking-[0.24em] text-cyan-400 uppercase">
            İnşaat & Gayrimenkul
          </p>
          <p className="mt-6 max-w-xs leading-relaxed text-white/60">{brand.intro}</p>
        </div>

        <nav aria-label="Site bölümleri">
          <p className="eyebrow text-white/60">Keşfet</p>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-white/70 transition-colors hover:text-cyan-400">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Emlak tipleri">
          <p className="eyebrow text-white/60">Emlak Tipleri</p>
          <ul className="mt-5 space-y-3">
            {categories.map((c) => (
              <li key={c.name}>
                <a href="#portfoy" className="text-white/70 transition-colors hover:text-cyan-400">
                  {c.name} <span className="text-white/50">({c.count})</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-white/60">İletişim</p>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <PinIcon className="h-5 w-5 shrink-0 text-cyan-400" />
              <span className="text-white/70">{brand.address}</span>
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="h-5 w-5 shrink-0 text-cyan-400" />
              <a href={brand.officePhoneHref} className="text-white/70 transition-colors hover:text-cyan-400">
                {brand.officePhone}
              </a>
            </li>
            <li className="flex gap-3">
              <MailIcon className="h-5 w-5 shrink-0 text-cyan-400" />
              <a
                href={`mailto:${brand.email}`}
                className="text-white/70 break-all transition-colors hover:text-cyan-400"
              >
                {brand.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="container-page flex flex-col gap-5 py-7 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-white/60">
            © {new Date().getFullYear()} {brand.legalName}. Tüm hakları saklıdır.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/60 transition-colors hover:text-cyan-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
