import Image from 'next/image';
import type { Listing } from '@/data/site';
import { AreaIcon, ArrowIcon, BathIcon, BedIcon, PinIcon } from './icons';

type Props = { listing: Listing; priority?: boolean; large?: boolean };

export function ListingCard({ listing, priority = false, large = false }: Props) {
  const isRent = listing.status === 'Kiralık';

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-navy-800/8 transition-all duration-500 ease-out-quint hover:-translate-y-1.5 hover:shadow-lift-lg"
    >
      <div className={`relative overflow-hidden ${large ? 'aspect-16/10' : 'aspect-4/3'}`}>
        <Image
          src={listing.image}
          alt={`${listing.title} — ${listing.district}, Sapanca`}
          fill
          priority={priority}
          sizes={large ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
          className="object-cover transition-transform duration-[900ms] ease-out-quint group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/5 to-transparent" />

        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span
            className={`rounded-full px-3.5 py-1.5 font-condensed text-[10px] font-bold tracking-[0.16em] uppercase backdrop-blur-md ${
              isRent ? 'bg-white/90 text-navy-900' : 'bg-cyan-500/95 text-white'
            }`}
          >
            {listing.status}
          </span>
          <span className="rounded-full bg-navy-950/55 px-3.5 py-1.5 font-condensed text-[10px] font-bold tracking-[0.16em] text-white/90 uppercase backdrop-blur-md">
            {listing.kind}
          </span>
        </div>

        <div className="absolute inset-x-5 bottom-4">
          <p className={`font-display font-bold text-white ${large ? 'text-3xl' : 'text-2xl'}`}>{listing.price}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2.5 flex items-center gap-1.5 font-condensed text-[11px] tracking-[0.14em] text-navy-800/55 uppercase">
          <PinIcon className="h-3.5 w-3.5" />
          {listing.district}
        </p>

        <h3 className={`font-display font-bold text-ink ${large ? 'text-2xl' : 'text-lg'}`}>{listing.title}</h3>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-ink/80">
          {listing.rooms && (
            <li className="flex items-center gap-1.5">
              <BedIcon className="h-4 w-4 text-cyan-600" />
              {listing.rooms}
            </li>
          )}
          {listing.baths && (
            <li className="flex items-center gap-1.5">
              <BathIcon className="h-4 w-4 text-cyan-600" />
              {listing.baths} banyo
            </li>
          )}
          <li className="flex items-center gap-1.5">
            <AreaIcon className="h-4 w-4 text-cyan-600" />
            {listing.area}
          </li>
        </ul>

        <div className="hairline my-5" />

        <ul className="flex flex-wrap gap-2">
          {listing.highlights.map((h) => (
            <li
              key={h}
              className="rounded-full bg-navy-800/6 px-3 py-1 text-[12px] font-medium text-navy-800"
            >
              {h}
            </li>
          ))}
        </ul>

        <a
          href="#iletisim"
          className="mt-6 inline-flex items-center gap-2 self-start font-condensed text-[12px] font-bold tracking-[0.14em] text-navy-800 uppercase transition-colors hover:text-cyan-600"
        >
          Detay & Randevu
          <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
