const UPLOADS = 'https://www.sapancagayrimenkul.com/wp-content/uploads';

export const brand = {
  name: 'RÜŞTÜLER',
  legalName: 'Rüştüler İnşaat & Gayrimenkul',
  tagline: 'Sapanca ve Kırkpınar’da göl manzaralı villa, arsa ve yatırım portföyü',
  intro:
    'Doğa ile iç içe bir yaşama hazır mısınız? Sapanca’da hayallerinize kavuşmanıza yardımcı oluyoruz. Bizimle iletişim kurarak hayallerinize bir pencere açın.',
  address: 'Hasanpaşa Mah. İstasyon Cad. No: 8a Kırkpınar / Sapanca / Sakarya',
  officePhone: '0264 592 24 89',
  officePhoneHref: 'tel:+902645922489',
  mobilePhone: '0532 768 72 93',
  mobilePhoneHref: 'tel:+905327687293',
  whatsapp: 'https://wa.me/905327687293',
  email: 'rustubagdat@gmail.com',
  mapsDirections:
    'https://www.google.com/maps/dir/?api=1&destination=Hasanpa%C5%9Fa+Mah.+%C4%B0stasyon+Cad.+No:+8a+K%C4%B1rkp%C4%B1nar+Sapanca+Sakarya',
  workingHours: 'Pazartesi – Cumartesi 09:00 – 19:00 · Pazar randevu ile',
} as const;

export const stats = [
  { value: '37', label: 'Aktif portföy ilanı' },
  { value: '6', label: 'Emlak kategorisi' },
  { value: 'Kırkpınar', label: 'Uzmanlık bölgesi' },
  { value: '45 dk', label: 'İstanbul’a mesafe' },
] as const;

export type Listing = {
  id: string;
  title: string;
  price: string;
  status: 'Satılık' | 'Kiralık';
  kind: 'Villa' | 'Arsa' | 'İşyeri' | 'Daire' | 'Bungalov';
  district: string;
  rooms?: string;
  baths?: string;
  area: string;
  image: string;
  highlights: string[];
  featured?: boolean;
};

export const listings: Listing[] = [
  {
    id: 'panoramik-gol-manzarali-villa',
    title: 'Panoramik Göl Manzaralı Müstakil Sıfır Villa',
    price: '34.250.000 ₺',
    status: 'Satılık',
    kind: 'Villa',
    district: 'Kurtköy · Dibektaş',
    rooms: '4+1',
    baths: '4',
    area: '240 m²',
    image: `${UPLOADS}/2025/07/f68ab4ea-4c2e-47f2-b3d3-557449e61d91.jpeg`,
    highlights: ['Anahtar teslim', 'Akıllı ev altyapısı', 'Yerden ısıtma'],
    featured: true,
  },
  {
    id: 'bagdat-caddesi-iki-villa',
    title: 'Bağdat Caddesi 3.030 m² Arsa İçinde Havuzlu 2 Villa',
    price: '445.000.000 ₺',
    status: 'Satılık',
    kind: 'Villa',
    district: 'Kırkpınar · Bağdat Caddesi',
    rooms: '5+1',
    baths: '6',
    area: '435 m²',
    image: `${UPLOADS}/2025/06/7eba339e-e613-4303-a392-ef00754b520b.jpeg`,
    highlights: ['İki müstakil yapı', 'Özel havuz', 'Cadde üzeri'],
    featured: true,
  },
  {
    id: 'kirkpinar-villa-imarli-arsa',
    title: 'Kırkpınar’da %30 Villa İmarlı 7.502 m² Arsa',
    price: '168.795.000 ₺',
    status: 'Satılık',
    kind: 'Arsa',
    district: 'Kırkpınar',
    area: '7.502 m²',
    image: `${UPLOADS}/2026/06/1.webp`,
    highlights: ['%30 villa imarı', 'Göl manzarası', 'İfrazlı'],
    featured: true,
  },
  {
    id: 'turizm-imarli-arsa',
    title: '%60 / 3 Kat Turizm İmarlı Satılık Arsa',
    price: '150.000.000 ₺',
    status: 'Satılık',
    kind: 'Arsa',
    district: 'Kırkpınar · Bağdat Caddesi',
    area: '9.633 m²',
    image: `${UPLOADS}/2025/05/9a5a596e-5260-4f5b-9b7c-6fc0bb44b8ba.jpeg`,
    highlights: ['Turizm imarlı', 'Kat karşılığı uygun', 'Ana arter'],
  },
  {
    id: 'bagdat-caddesi-havuzlu-villa',
    title: 'Bağdat Caddesi Üzerinde Müstakil Havuzlu 4+1 Villa',
    price: '39.544.000 ₺',
    status: 'Satılık',
    kind: 'Villa',
    district: 'Kırkpınar · Bağdat Caddesi',
    rooms: '4+1',
    baths: '4',
    area: '300 m²',
    image: `${UPLOADS}/2025/05/2156c4ef-26a2-4add-8ec5-34fccb2367aa-1.jpeg`,
    highlights: ['Özel havuz', 'Müstakil bahçe', 'Sıfır bina'],
    featured: true,
  },
  {
    id: 'mahmudiye-mustakil-villa',
    title: 'Mahmudiye 800 m² Arsa İçinde Müstakil 5+1 Villa',
    price: '28.750.000 ₺',
    status: 'Satılık',
    kind: 'Villa',
    district: 'Mahmudiye',
    rooms: '5+1',
    area: '200 m²',
    image: `${UPLOADS}/2026/04/mahmudiyevilla1.jpg`,
    highlights: ['800 m² arsa', 'Peyzajlı bahçe', 'Müstakil'],
  },
  {
    id: 'site-icerisinde-satilik-villa',
    title: 'Kırkpınar’da Site İçerisinde Satılık Villa',
    price: '25.000.000 ₺',
    status: 'Satılık',
    kind: 'Villa',
    district: 'Kırkpınar',
    rooms: '3+1',
    baths: '2',
    area: '180 m²',
    image: `${UPLOADS}/2025/07/d716f152-9292-4472-a049-b5d660908518.jpeg`,
    highlights: ['Güvenlikli site', 'Ortak havuz', 'Kapalı otopark'],
  },
  {
    id: 'triplex-villa-satilik',
    title: 'Havuzlu, Site İçinde 4+2 Triplex Villa',
    price: '9.000.000 ₺',
    status: 'Satılık',
    kind: 'Villa',
    district: 'Kırkpınar',
    rooms: '4+2',
    baths: '2',
    area: '200 m²',
    image: `${UPLOADS}/2026/05/1-1.webp`,
    highlights: ['Triplex', 'Site içi havuz', 'Manzaralı teras'],
  },
  {
    id: 'devren-turistik-tesis',
    title: 'Hacımercan Mahallesi Devren Satılık Turistik Tesis',
    price: '5.000.000 ₺',
    status: 'Satılık',
    kind: 'İşyeri',
    district: 'Hacımercan',
    rooms: '2+1',
    area: '300 m²',
    image: `${UPLOADS}/2025/05/d871d81d-e53e-4b2a-80bc-21774d358ed0.jpeg`,
    highlights: ['İşletmesi devam eden', 'Turistik bölge', 'Devren'],
  },
  {
    id: 'kiralik-5-2-havuzlu-villa',
    title: 'Kırkpınar 5+2 Havuzlu Asansörlü Manzaralı Villa',
    price: '250.000 ₺ / ay',
    status: 'Kiralık',
    kind: 'Villa',
    district: 'Kırkpınar',
    rooms: '5+2',
    baths: '6+',
    area: '475 m²',
    image: `${UPLOADS}/2025/04/4.jpeg`,
    highlights: ['Asansörlü', 'Özel havuz', 'Panoramik manzara'],
    featured: true,
  },
  {
    id: 'kiralik-butik-otel',
    title: 'Kırkpınar Merkez Ana Cadde Üzeri 3 Katlı Butik Otel',
    price: '150.000 ₺ / ay',
    status: 'Kiralık',
    kind: 'İşyeri',
    district: 'Kırkpınar Merkez',
    baths: '5',
    area: '1.900 m²',
    image: `${UPLOADS}/2026/04/1.jpg`,
    highlights: ['3 kat', 'Ana cadde üzeri', 'Turizm işletmesi'],
  },
  {
    id: 'kiralik-mustakil-villa',
    title: 'Kırkpınar’da Kiralık Müstakil Villa',
    price: '95.000 ₺ / ay',
    status: 'Kiralık',
    kind: 'Villa',
    district: 'Kırkpınar',
    rooms: '4+1',
    baths: '4',
    area: '250 m²',
    image: `${UPLOADS}/2025/12/74de417e-c046-4aee-91a0-7e3fb4947b39.jpeg`,
    highlights: ['Müstakil bahçe', 'Eşyalı', 'Uzun dönem'],
  },
  {
    id: 'kiralik-triplex-villa',
    title: 'Site İçinde, Havuzlu, 4+1 Triplex Villa',
    price: '70.000 ₺ / ay',
    status: 'Kiralık',
    kind: 'Villa',
    district: 'Kırkpınar',
    rooms: '4+1',
    baths: '2',
    area: '200 m²',
    image: `${UPLOADS}/2026/05/1.webp`,
    highlights: ['Site içi', 'Havuzlu', 'Triplex'],
  },
  {
    id: 'kiralik-bungalov',
    title: 'Kırkpınar’da Sıcak Havuzlu Jakuzili Bungalov',
    price: '8.000 ₺ / gece',
    status: 'Kiralık',
    kind: 'Bungalov',
    district: 'Kırkpınar',
    rooms: '2+1',
    baths: '1',
    area: '200 m²',
    image: `${UPLOADS}/2024/05/1.jpg`,
    highlights: ['Sıcak havuz', 'Jakuzi', 'Günlük kiralama'],
  },
  {
    id: 'kiralik-daire',
    title: 'Kırkpınar’da Kiralık 2+1 Daire',
    price: '30.000 ₺ / ay',
    status: 'Kiralık',
    kind: 'Daire',
    district: 'Kırkpınar',
    rooms: '2+1',
    baths: '1',
    area: '85 m²',
    image: `${UPLOADS}/2025/12/214a3638-e26b-4f5e-86b3-5ab6a73e9a16-2.jpeg`,
    highlights: ['Merkezi konum', 'Asansörlü', 'Yeni bina'],
  },
];

export const advantages = [
  {
    title: 'Doğa İle İç İçe Bir Yaşam',
    body:
      'Sapanca Gölü ve çevresindeki yemyeşil ormanlar ile doğa severler için ideal bir yer. Temiz hava, huzurlu ortam ve muhteşem manzaralar ile Sapanca’da stresten uzak bir yaşam sürebilirsiniz.',
  },
  {
    title: 'Yatırım Değeri',
    body:
      'Sapanca, son yıllarda artan popülerliği ile emlak yatırımı için de cazip bir lokasyon haline gelmiştir. Göl kenarındaki villalar, bungalovlar ve apartman daireleri; hem tatil evi hem de yatırım amaçlı olarak tercih edilmektedir.',
  },
  {
    title: 'Sosyal Olanaklar',
    body:
      'Sapanca’da son yıllarda birçok kafe, restoran, mağaza ve eğlence mekânı açılmıştır. Bu sayede Sapanca’da yaşayanlar sosyal bir yaşamın da keyfini çıkarabilirler.',
  },
] as const;

export const services = [
  {
    id: 'satin-al',
    label: 'Satın Al',
    headline: 'Hayallerinize Sapanca’da Sahip Olun',
    body:
      'Sapanca’da hayalinizdeki daireyi, villayı, arsayı, işyerini veya ofisi bulmak için doğru yerdesiniz. Aradığınız emlak türünü ve kriterlerinizi bize bildirin; deneyimli ekibimiz en kısa sürede eşleştirme yapar.',
    cta: 'Kriterlerimi ileteyim',
  },
  {
    id: 'hemen-sat',
    label: 'Hemen Sat',
    headline: 'Gayrimenkulünüzü Hızlı ve Kolayca Satın',
    body:
      'Sapanca’daki daire, villa, arsa, işyeri veya ofisinizi en kısa sürede ve en iyi fiyata satmanıza yardımcı oluyoruz. Değerleme ve pazarlama süreci bizde; siz sadece teklifleri değerlendirin.',
    cta: 'Ücretsiz değerleme al',
  },
  {
    id: 'kirala',
    label: 'Kirala',
    headline: 'Gayrimenkulünüzü Kolayca Kiralayın',
    body:
      'Geniş pazarlama ağımız ve deneyimli ekibimiz ile gayrimenkulünüzü en kısa sürede, en uygun fiyata ve doğru kiracıya ulaştırmak için çalışıyoruz.',
    cta: 'Kiralama sürecini başlat',
  },
  {
    id: 'danisma',
    label: 'Danışma',
    headline: 'Yatırımınız İçin Uzman Danışmanlık',
    body:
      'Sapanca’da yatırım yapmak isteyen kişi ve firmalara kapsamlı danışmanlık ve broker hizmetleri sunuyoruz. İmar durumu, getiri analizi ve bölge raporu tek bir görüşmede.',
    cta: 'Danışman ile görüş',
  },
] as const;

export const categories = [
  { name: 'Villa', count: 26, image: `${UPLOADS}/2025/07/f68ab4ea-4c2e-47f2-b3d3-557449e61d91.jpeg` },
  { name: 'Arsa', count: 8, image: `${UPLOADS}/2026/06/1.webp` },
  { name: 'İşyeri', count: 4, image: `${UPLOADS}/2026/04/1.jpg` },
  { name: 'Konut', count: 3, image: `${UPLOADS}/2025/07/d716f152-9292-4472-a049-b5d660908518.jpeg` },
  { name: 'Bungalov', count: 2, image: `${UPLOADS}/2024/05/1.jpg` },
  { name: 'Daire', count: 1, image: `${UPLOADS}/2025/12/214a3638-e26b-4f5e-86b3-5ab6a73e9a16-2.jpeg` },
] as const;

export const team = [
  {
    name: 'Rüştü Bağdat',
    role: 'Broker & Emlak Danışmanı',
    phone: brand.mobilePhone,
    phoneHref: brand.mobilePhoneHref,
    initials: 'RB',
    focus: 'Arsa geliştirme, kat karşılığı ve yatırım danışmanlığı',
  },
  {
    name: 'Edanur Topçu',
    role: 'Emlak Danışmanı',
    phone: brand.officePhone,
    phoneHref: brand.officePhoneHref,
    initials: 'ET',
    focus: 'Villa satış & kiralama, portföy yönetimi',
  },
] as const;

export const vipService = {
  eyebrow: 'Araç Kiralama VIP Hizmetleri',
  headline: 'Kiralık Araç, Havaalanı Transfer ve Bölge Turları',
  body:
    'İstanbul havaalanlarından Sapanca’ya ve Sapanca’dan havaalanına transferleriniz yapılır. Sapanca günübirlik tur hizmetleri ve istenen her bölgeye turlar, deneyimli ve bölgenin en iyisi olan uzman kadromuzla verilmektedir.',
  items: ['İstanbul havaalanı transferi', 'Günübirlik Sapanca turu', 'Özel şoförlü VIP araç'],
} as const;

export const nav = [
  { label: 'Portföy', href: '#portfoy' },
  { label: 'Neden Sapanca', href: '#neden-sapanca' },
  { label: 'Hizmetler', href: '#hizmetler' },
  { label: 'Ekip', href: '#ekip' },
  { label: 'İletişim', href: '#iletisim' },
] as const;

export const heroImage = `${UPLOADS}/2025/06/7eba339e-e613-4303-a392-ef00754b520b.jpeg`;
