import type { Metadata } from 'next';
import Link from 'next/link';
import { LOGO_PATH } from '@/lib/shapes';
import { film, site } from '@/lib/site';
import css from './connect.module.css';

// The printed event QR opens this address, so never move or rename this route.
// Keep it light: people open it on mobile data.
export const metadata: Metadata = {
  title: 'Connect',
  description: 'WhatsApp, call or save Aura+, a branding and advertising studio in Jaffna, Sri Lanka.',
  alternates: { canonical: '/connect/' },
};

const OUTLINE = 'M498 448 683 189 742 276 801 189 859 276 918 189 1103 448H897L874 411H833L800 461 768 411H727L703 448Z';

export default function Connect() {
  return (
    <main className={css.page}>
      <div className={css.top}>
        <svg viewBox="498 189 605 272" aria-hidden="true">
          <path className={css.ring} d={OUTLINE} /><path className={css.ring} d={OUTLINE} /><path className={css.ring} d={OUTLINE} />
          <path fillRule="evenodd" d={LOGO_PATH} />
        </svg>
        <h1>Aura+</h1>
        <p>Branding and advertising studio, Jaffna</p>
      </div>
      <div className={css.go}>
        <a className={css.main} href={`${site.whatsapp}?text=${encodeURIComponent('Hi Aura+, we met at the event.')}`} target="_blank" rel="noopener">Chat on WhatsApp</a>
        <a className={css.save} href="/aura-plus.vcf" download="aura-plus.vcf">Save contact</a>
        <a href={site.phoneLink}>Call</a>
        <a href={`mailto:${site.email}`}>Email</a>
      </div>
      <ul className={css.social}>{site.social.map(({ name, url }) => <li key={name}><a href={url} target="_blank" rel="noopener">{name}</a></li>)}</ul>
      <h2>One gift.<br />Two children. Two choices.</h2>
      <video controls playsInline preload="none" poster={film.cover} src={film.phone} />
      <p className={css.note}>Our short film for {film.client}.</p>
      <address>
        {site.address}<br />{site.phone}<br />{site.email}<br />
        <a href={site.map} target="_blank" rel="noopener">Open in Maps</a>
      </address>
      <Link className={css.site} href="/" prefetch={false}>See the full website</Link>
    </main>
  );
}
