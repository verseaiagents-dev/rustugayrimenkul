import { brand, team } from '@/data/site';
import { CheckIcon, PhoneIcon, WhatsAppIcon } from './icons';
import { Reveal } from './reveal';

const guarantees = [
  'Tapu, imar ve ruhsat kontrolü satış öncesinde tamamlanır',
  'Her ilan bizzat yerinde incelenir ve fotoğraflanır',
  'Alıcı ve satıcı için sözleşme sürecinde hukuki yönlendirme',
  'Satış sonrası tadilat, peyzaj ve kiralama desteği',
];

export function Team() {
  return (
    <section id="ekip" className="bg-white py-24 md:py-32">
      <div className="container-page grid gap-16 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <p className="eyebrow mb-4 text-cyan-600">Ekibimiz</p>
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold text-ink">
            Bölgeyi <span className="text-navy-800">sokak sokak</span> bilen bir ekip
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-ink/75">
            Kırkpınar’da ofisimizden yürüyerek gidebileceğimiz portföylerle çalışıyoruz. Bir villanın hangi saatte göl
            manzarası aldığını, hangi arsanın yol kotunun uygun olduğunu deneyimle biliyoruz.
          </p>

          <ul className="mt-9 space-y-4">
            {guarantees.map((g) => (
              <li key={g} className="flex gap-3.5 text-slate-ink/80">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/12 text-cyan-600">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {g}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 110}>
              <div className="group flex h-full flex-col rounded-2xl bg-mist p-8 ring-1 ring-navy-800/8 transition-all duration-500 ease-out-quint hover:-translate-y-1.5 hover:bg-navy-900 hover:shadow-lift-lg">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-800 font-display text-xl font-bold text-white transition-colors duration-500 group-hover:bg-cyan-500">
                  {m.initials}
                </span>

                <h3 className="mt-6 text-xl font-bold text-ink transition-colors duration-500 group-hover:text-white">
                  {m.name}
                </h3>
                <p className="mt-1 font-condensed text-[11px] tracking-[0.16em] text-cyan-600 uppercase transition-colors duration-500 group-hover:text-cyan-400">
                  {m.role}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-ink/70 transition-colors duration-500 group-hover:text-white/60">
                  {m.focus}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <a
                    href={m.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-navy-800 ring-1 ring-navy-800/10 transition-colors hover:bg-cyan-500 hover:text-white hover:ring-transparent"
                  >
                    <PhoneIcon className="h-3.5 w-3.5" />
                    {m.phone}
                  </a>
                  <a
                    href={brand.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} ile WhatsApp üzerinden görüş`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-800 ring-1 ring-navy-800/10 transition-colors hover:bg-cyan-500 hover:text-white hover:ring-transparent"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
