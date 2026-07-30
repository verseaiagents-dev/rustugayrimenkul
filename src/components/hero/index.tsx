import { heroImage, stats } from '@/data/site';
import { PinIcon, SearchIcon } from '../icons';
import { resolveHeroBackground } from './backgrounds/registry';

const statuses = ['Satılık', 'Kiralık'];
const kinds = ['Villa', 'Arsa', 'Konut', 'Bungalov', 'İşyeri', 'Daire'];
const districts = ['Kırkpınar', 'Sapanca Merkez', 'Mahmudiye', 'Kurtköy', 'Hacımercan', 'Ünlüce'];
const budgets = ['5 – 15 M ₺', '15 – 35 M ₺', '35 – 100 M ₺', '100 M ₺ +'];

function Field({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="group flex min-w-0 flex-1 flex-col gap-1 px-5 py-3.5 text-left">
      <span className="eyebrow text-[10px] text-navy-800/55">{label}</span>
      <select
        defaultValue=""
        className="w-full cursor-pointer appearance-none truncate bg-transparent font-sans text-sm font-medium text-ink outline-none"
        aria-label={label}
      >
        <option value="">Tümü</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Hero() {
  const { Component: Background } = resolveHeroBackground();

  return (
    <section id="ust" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <Background
        src={heroImage}
        alt="Kırkpınar Bağdat Caddesi üzerinde havuzlu müstakil villa, Sapanca"
      />

      <div className="container-page relative pt-32 pb-14">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6 flex items-center gap-2.5 text-cyan-400">
            <PinIcon className="h-4 w-4" />
            Sapanca · Sakarya
          </p>

          <h1 className="text-[clamp(2.4rem,6.2vw,4.5rem)] font-bold  text-white">
            Göl manzaralı yaşamın doğru adresi
            <br />
        
          </h1>

          <div className="h-20"></div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#portfoy"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-condensed text-sm font-bold tracking-[0.12em] text-navy-900 uppercase shadow-lift-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-500 hover:text-white"
            >
              Portföyü Keşfet
            </a>
            <a
              href="#hizmetler"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 font-condensed text-sm font-bold tracking-[0.12em] text-white uppercase transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              Değerleme İsteyin
            </a>
          </div>
        </div>

        <form
          action="#portfoy"
          className="mt-14 overflow-hidden rounded-2xl bg-white/95 shadow-lift-lg ring-1 ring-white/40 backdrop-blur-xl"
        >
          <div className="flex flex-col divide-y divide-navy-800/10 lg:flex-row lg:items-stretch lg:divide-x lg:divide-y-0">
            <Field label="İlan Durumu" options={statuses} />
            <Field label="Emlak Tipi" options={kinds} />
            <Field label="Bölge" options={districts} />
            <Field label="Bütçe" options={budgets} />
            <div className="p-2.5 lg:p-3">
              <button
                type="submit"
                className="flex h-full w-full items-center justify-center gap-2.5 rounded-xl bg-navy-800 px-8 py-3.5 font-condensed text-sm font-bold tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:bg-cyan-500"
              >
                <SearchIcon className="h-4 w-4" />
                Ara
              </button>
            </div>
          </div>
        </form>

        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-white/15 pt-9 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="font-display text-3xl font-bold text-white md:text-4xl">{s.value}</dt>
              <dd className="mt-1.5 font-condensed text-[11px] tracking-[0.16em] text-white/55 uppercase">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
