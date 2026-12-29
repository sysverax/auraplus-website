'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { film } from '@/lib/site';

const stills = [
  ['/images/renzo-gift.jpg', "A father in a pilot's uniform gives two children small blue gift boxes"],
  ['/images/renzo-boxes.jpg', 'Both boxes are open and filled with soil'],
  ['/images/renzo-flowers.jpg', 'A girl stands behind pots of white flowers'],
];

export default function Work() {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState('');

  // The film loads only when someone asks for it; phones get the smaller file.
  const play = () => {
    if (video.current) void video.current.play().catch(() => {});
    else setSrc(matchMedia('(max-width:900px)').matches ? film.phone : film.full);
  };

  useEffect(() => {
    const fromHero = () => { box.current?.scrollIntoView({ block: 'center' }); play(); };
    addEventListener('aura:play-film', fromHero);
    return () => removeEventListener('aura:play-film', fromHero);
  }, []);

  return (
    <section id="work" className="white"><div className="wrap">
      <h2>One gift.<br />Two children.<br />Two choices.</h2>
      <div className="player" ref={box}>
        {src ? (
          <video ref={video} src={src} poster={film.cover} controls playsInline autoPlay />
        ) : (
          <>
            <Image src={film.cover} width={1600} height={900} alt="A family looks down at the camera with their hands reaching out, from the Renzo film" />
            <button type="button" onClick={play}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>Play the film, 1:56</button>
          </>
        )}
      </div>
      <div className="case">
        <p className="lead">A short film for {film.client}. We made all of it, from the first idea to the last note of music.</p>
        <dl>
          <div><dt>Client</dt><dd><a href={film.clientUrl} target="_blank" rel="noopener">{film.client}</a></dd></div>
          <div><dt>What we did</dt><dd>Concept, storytelling, screenplay, shoot, edit, music</dd></div>
        </dl>
      </div>
      <div className="stills">{stills.map(([url, alt]) => <Image key={url} src={url} width={1000} height={562} alt={alt} />)}</div>
    </div></section>
  );
}
