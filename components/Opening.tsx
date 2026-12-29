'use client';

import { useEffect, useRef } from 'react';
import { film, site } from '@/lib/site';

/** Star, logo, film. The 3D code loads separately so the page itself stays light. */
export default function Opening() {
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    let live = true;
    let clean = () => {};
    import('@/lib/opening')
      .then(({ mountOpening }) => { if (live && track.current) clean = mountOpening(track.current); })
      .catch(() => track.current?.classList.add('plain'));
    return () => { live = false; clean(); };
  }, []);

  return (
    <section id="track" ref={track}>
      <noscript><style>{'#track{height:auto!important}#stage canvas,#play{display:none!important}#herofilm,#hero{opacity:1!important;visibility:visible!important}'}</style></noscript>
      <div id="stage">
        <video id="herofilm" muted loop playsInline preload="auto" poster={film.cover} src={film.preview} aria-hidden="true" tabIndex={-1} />
        <canvas id="c" role="img" aria-label="A four-point star folds into the Aura+ logo" />
        {/* order matters: top, right, bottom, left */}
        <div className="tag">Branding</div><div className="tag">Advertising</div><div className="tag">Video</div><div className="tag">Design</div>
        <div id="hero">
          <h1>Ideas, unfolded.</h1>
          <p>Aura+ is a {site.tagline.toLowerCase().replace('jaffna', 'Jaffna')}.</p>
          <a className="btn" href="#work" onClick={(e) => { e.preventDefault(); dispatchEvent(new Event('aura:play-film')); }}>Watch the film</a>
        </div>
        <button id="play" type="button" aria-label="Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg></button>
      </div>
    </section>
  );
}
