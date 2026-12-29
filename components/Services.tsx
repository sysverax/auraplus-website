'use client';

import { useEffect, useRef, useState } from 'react';
import { STAR } from '@/lib/shapes';
import { services, type ServiceId } from '@/lib/site';

export default function Services() {
  const [active, setActive] = useState<ServiceId>('branding');
  const list = useRef<HTMLUListElement>(null);

  // The service in the middle of the screen lights its point of the star.
  useEffect(() => {
    const onScroll = () => {
      const mid = innerHeight / 2;
      for (const row of list.current?.children ?? []) {
        const b = row.getBoundingClientRect();
        if (b.top <= mid && b.bottom > mid) setActive((row as HTMLElement).dataset.id as ServiceId);
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="services"><div className="wrap two">
      <div className="starbox">
        <h2>Four skills,<br />one star.</h2>
        <svg viewBox="-320 -320 640 640" aria-hidden="true">
          {services.map(({ id }) => <path key={id} className={`arm ${id} ${active === id ? 'on' : ''}`} d={STAR[id]} />)}
        </svg>
      </div>
      <ul className="svcs" ref={list}>
        {services.map(({ id, name, text, items }) => (
          <li key={id} data-id={id} className={`svc ${id} ${active === id ? 'on' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(id)}>
            <h3>{name}</h3>
            <p>{text}</p>
            <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </li>
        ))}
      </ul>
    </div></section>
  );
}
