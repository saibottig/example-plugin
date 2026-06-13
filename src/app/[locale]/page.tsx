import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ValueProposition from '@/components/ValueProposition';
import SkillsMatrix from '@/components/SkillsMatrix';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SectionWrapper from '@/components/SectionWrapper';

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectionWrapper id="values">
          <ValueProposition />
        </SectionWrapper>
        <SectionWrapper>
          <SkillsMatrix />
        </SectionWrapper>
        <SectionWrapper>
          <ExperienceTimeline />
        </SectionWrapper>
        <SectionWrapper>
          <Education />
        </SectionWrapper>
        <SectionWrapper>
          <Contact />
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
