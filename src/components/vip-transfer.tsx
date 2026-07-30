import Image from 'next/image';
import { brand, vipService } from '@/data/site';
import { ArrowIcon, CheckIcon } from './icons';
import { Reveal } from './reveal';

const IMAGE = 'https://www.sapancagayrimenkul.com/wp-content/uploads/2025/04/sapanca-golu.jpg';

export function VipTransfer() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-24 md:py-32">
      <Image
        src={IMAGE}
        alt="Sapanca Gölü kıyısı, gün batımı"
        fill
        sizes="100vw"
        quality={70}
        className="-z-20 object-cover opacity-25"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/55" />

      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4 text-cyan-400">{vipService.eyebrow}</p>
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-bold text-white">{vipService.headline}</h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">{vipService.body}</p>

          <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
            {vipService.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-white/85">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-cyan-500 px-8 py-4 font-condensed text-[13px] font-bold tracking-[0.12em] text-white uppercase shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-400"
          >
            Transfer & Tur Talebi
            <ArrowIcon className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
