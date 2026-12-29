'use client';

import { useEffect, useState } from 'react';
import { site } from '@/lib/site';
import Logo from './Logo';

const links = [['#work', 'Work'], ['#services', 'Services'], ['#how', 'How we work'], ['#about', 'About'], ['#contact', 'Contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const track = document.getElementById('track');
    // turns solid once the film shows behind it
    const onScroll = () => setSolid(!!track && scrollY > (track.offsetHeight - innerHeight) * 0.67);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('keydown', onKey);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onKey); };
  }, []);

  return (
    <header className={solid || open ? 'solid' : ''}>
      <a className="brand" href="#track" aria-label="Aura+, back to the start"><Logo /><span>Aura+</span></a>
      <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
        {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="btn small" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
      <button id="menu" type="button" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  );
}
