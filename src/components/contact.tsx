'use client';

import { useState } from 'react';
import { brand } from '@/data/site';
import { ArrowIcon, CheckIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './icons';
import { Reveal } from './reveal';

const MAP_SRC =
  'https://www.google.com/maps?q=Hasanpa%C5%9Fa%20Mah.%20%C4%B0stasyon%20Cad.%20No:%208a%20K%C4%B1rkp%C4%B1nar%20Sapanca%20Sakarya&z=15&output=embed';

const intents = ['Satın almak istiyorum', 'Satmak istiyorum', 'Kiralamak istiyorum', 'Yatırım danışmanlığı'];

const inputClass =
  'w-full rounded-xl border border-navy-800/12 bg-white px-4 py-3.5 text-[15px] text-ink transition-colors placeholder:text-navy-800/35 focus:border-cyan-500 focus:outline-none';

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="iletisim" className="bg-white py-24 md:py-32">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4 text-cyan-600">İletişim</p>
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold text-ink">
            Bir görüşme, <span className="text-navy-800">doğru kararın başlangıcı.</span>
          </h2>
          <p className="mt-5 text-lg text-slate-ink/75">
            Formu bırakın, aynı gün içinde size dönüş yapalım. Ya da doğrudan arayın — Kırkpınar’daki ofisimizde
            kahvemiz hazır.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="rounded-2xl bg-mist p-8 ring-1 ring-navy-800/8 md:p-10">
              {sent ? (
                <div className="flex flex-col items-center gap-5 py-14 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/12 text-cyan-600">
                    <CheckIcon className="h-7 w-7" />
                  </span>
                  <h3 className="text-2xl font-bold text-ink">Talebiniz alındı</h3>
                  <p className="max-w-sm text-slate-ink/70">
                    Bu bir demo formudur; gerçek kurulumda talep doğrudan danışmana ve CRM’e düşer. En kısa sürede dönüş
                    yapılır.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="font-condensed text-[12px] font-bold tracking-[0.14em] text-navy-800 uppercase underline decoration-cyan-500 decoration-2 underline-offset-4"
                  >
                    Yeni talep gönder
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <label className="flex flex-col gap-2">
                    <span className="eyebrow text-navy-800/60">Ad Soyad</span>
                    <input required name="name" autoComplete="name" placeholder="Adınız" className={inputClass} />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="eyebrow text-navy-800/60">Telefon</span>
                    <input
                      required
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="05xx xxx xx xx"
                      className={inputClass}
                    />
                  </label>

                  <label className="flex flex-col gap-2 sm:col-span-2">
                    <span className="eyebrow text-navy-800/60">E-posta</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="ornek@eposta.com"
                      className={inputClass}
                    />
                  </label>

                  <label className="flex flex-col gap-2 sm:col-span-2">
                    <span className="eyebrow text-navy-800/60">Talebiniz</span>
                    <select name="intent" defaultValue={intents[0]} className={`${inputClass} cursor-pointer`}>
                      {intents.map((i) => (
                        <option key={i} value={i}>
                          {i}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2 sm:col-span-2">
                    <span className="eyebrow text-navy-800/60">Mesajınız</span>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Bölge, bütçe ve oda sayısı gibi kriterlerinizi yazabilirsiniz."
                      className={`${inputClass} resize-y`}
                    />
                  </label>

                  <label className="flex items-start gap-3 text-sm text-slate-ink/70 sm:col-span-2">
                    <input required type="checkbox" name="kvkk" className="mt-1 h-4 w-4 accent-[#00aeef]" />
                    <span>
                      Kişisel verilerimin{' '}
                      <a href="#kvkk" className="text-navy-800 underline decoration-cyan-500 underline-offset-2">
                        KVKK Aydınlatma Metni
                      </a>{' '}
                      kapsamında işlenmesine onay veriyorum.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="mt-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-navy-800 px-8 py-4 font-condensed text-[13px] font-bold tracking-[0.12em] text-white uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-500 sm:col-span-2"
                  >
                    Talebimi Gönder
                    <ArrowIcon className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-2xl bg-navy-900 p-8 text-white">
                <h3 className="text-lg font-bold">{brand.legalName}</h3>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex gap-3.5">
                    <PinIcon className="h-5 w-5 shrink-0 text-cyan-400" />
                    <span className="text-white/75">{brand.address}</span>
                  </li>
                  <li className="flex gap-3.5">
                    <PhoneIcon className="h-5 w-5 shrink-0 text-cyan-400" />
                    <span className="flex flex-col gap-1">
                      <a href={brand.officePhoneHref} className="text-white transition-colors hover:text-cyan-400">
                        {brand.officePhone} <span className="text-white/45">· Ofis</span>
                      </a>
                      <a href={brand.mobilePhoneHref} className="text-white transition-colors hover:text-cyan-400">
                        {brand.mobilePhone} <span className="text-white/45">· Cep</span>
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-3.5">
                    <MailIcon className="h-5 w-5 shrink-0 text-cyan-400" />
                    <a
                      href={`mailto:${brand.email}`}
                      className="text-white break-all transition-colors hover:text-cyan-400"
                    >
                      {brand.email}
                    </a>
                  </li>
                  <li className="flex gap-3.5">
                    <ClockIcon className="h-5 w-5 shrink-0 text-cyan-400" />
                    <span className="text-white/75">{brand.workingHours}</span>
                  </li>
                </ul>

                <div className="mt-8 flex flex-wrap gap-2.5">
                  <a
                    href={brand.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-2.5 font-condensed text-[12px] font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-cyan-400"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={brand.mapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-condensed text-[12px] font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10"
                  >
                    Yol Tarifi Al
                  </a>
                </div>
              </div>

              <div className="relative min-h-72 flex-1 overflow-hidden rounded-2xl ring-1 ring-navy-800/10">
                <iframe
                  src={MAP_SRC}
                  title="Rüştüler İnşaat & Gayrimenkul ofis konumu — Kırkpınar, Sapanca"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
