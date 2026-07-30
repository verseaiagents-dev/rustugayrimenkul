import { Categories } from '@/components/categories';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { MobileCtaBar } from '@/components/mobile-cta-bar';
import { Portfolio } from '@/components/portfolio';
import { Services } from '@/components/services';
import { Team } from '@/components/team';
import { VipTransfer } from '@/components/vip-transfer';
import { WhySapanca } from '@/components/why-sapanca';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pb-16 lg:pb-0">
        <Hero />
        <Portfolio />
        <WhySapanca />
        <Services />
        <Categories />
        <Team />
        <VipTransfer />
        <Contact />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
