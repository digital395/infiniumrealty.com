import ContactSection from '@/components/common/cta';
// import PageHero from '@/components/common/inner-hero/main';
import NriFaq from '@/components/section/nri/faq';
import { nriData } from '@/data/nri';
import Nridocuments from '@/components/section/nri/document';
import Nriprocess from '@/components/section/nri/process';
import Nriwhy from '@/components/section/nri/why';
import NriIntro from '@/components/section/nri/intro';
import Hero from '@/components/common/InnerHero/hero';

export default function ProjectsPage() {
  const { hero, contact } = nriData;

  return (
    <main className="pt-15">
      <Hero {...hero} />
      {/* <PageHero data={nriData.hero} /> */}
      <NriIntro />
      <Nriwhy />
      <Nriprocess />
      {/* <Nridocuments /> */}
      <NriFaq />
      <ContactSection data={contact} />
    </main>
  );
}
