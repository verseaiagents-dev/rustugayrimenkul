import { advantages } from '@/data/site';
import { Reveal } from './reveal';

export function WhySapanca() {
  return (
    <section id="neden-sapanca" className="relative isolate overflow-hidden bg-navy-900 py-24 md:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_15%_0%,rgba(0,174,239,0.22),transparent_60%),radial-gradient(60%_50%_at_90%_100%,rgba(0,174,239,0.14),transparent_65%)]"
      />

      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4 text-cyan-400">Neden Sapanca</p>
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold text-white">
            Yaşamak için huzur, <span className="text-cyan-400">yatırım için değer.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {advantages.map((a, i) => (
            <Reveal key={a.title} delay={i * 110}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/12 bg-white/6 p-8 backdrop-blur-md transition-all duration-500 ease-out-quint hover:-translate-y-1.5 hover:border-cyan-500/40 hover:bg-white/10">
                <span className="font-display text-5xl font-bold text-white/12 transition-colors duration-500 group-hover:text-cyan-500/30">
                  0{i + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-white">{a.title}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
