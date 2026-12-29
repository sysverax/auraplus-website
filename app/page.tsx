import type { Metadata } from 'next';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import HowWeWork from '@/components/HowWeWork';
import Opening from '@/components/Opening';
import Services from '@/components/Services';
import Work from '@/components/Work';
import { site } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const business = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  description: site.tagline,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: 'No. 15/11, Sankiliyan Road, Nallur', addressLocality: 'Jaffna', postalCode: '40000', addressCountry: 'LK' },
  sameAs: site.social.map((s) => s.url),
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to content</a>
      <Header />
      <main>
        <Opening />
        <Work />
        <Services />
        <HowWeWork />
        <About />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
    </>
  );
}
