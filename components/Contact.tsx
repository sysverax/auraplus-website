'use client';

import { useState } from 'react';
import { services, site } from '@/lib/site';

export default function Contact() {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [needs, setNeeds] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  // There is no server: the form writes a WhatsApp message for the visitor to send.
  const n = name.trim(), b = business.trim(), m = message.trim();
  const lines = [
    (n || b) && `I'm ${n || 'writing'}${b ? ` from ${b}` : ''}.`,
    needs.length > 0 && `I need help with: ${needs.join(', ')}.`,
    m,
  ].filter(Boolean);
  const text = ['Hi Aura+,', ...(lines.length ? lines : ["I'd like to talk about a project."])].join('\n');
  const href = `${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const ways = [
    ['WhatsApp', site.whatsapp, site.phone],
    ['Call', site.phoneLink, site.phone],
    ['Email', `mailto:${site.email}`, site.email],
    ['Visit', site.map, site.address],
  ];

  return (
    <section id="contact"><div className="wrap two">
      <div>
        <h2>Tell us what you’re building.</h2>
        <ul className="ways">{ways.map(([label, url, value]) => <li key={label}><span>{label}</span><a href={url} {...(url.startsWith('http') && { target: '_blank', rel: 'noopener' })}>{value}</a></li>)}</ul>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); window.open(href, '_blank', 'noopener'); }}>
        <label htmlFor="ask-name">Your name</label>
        <input id="ask-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="ask-biz">Business name</label>
        <input id="ask-biz" autoComplete="organization" value={business} onChange={(e) => setBusiness(e.target.value)} />
        <fieldset>
          <legend>What do you need?</legend>
          <div className="chips">
            {services.map(({ id, name: label }) => (
              <label key={id}>
                <input type="checkbox" id={`need-${id}`} checked={needs.includes(label)} onChange={(e) => setNeeds((old) => (e.target.checked ? [...old, label] : old.filter((x) => x !== label)))} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label htmlFor="ask-msg">Tell us a little more</label>
        <textarea id="ask-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
        <a className="btn" id="send" href={href} target="_blank" rel="noopener">Send on WhatsApp</a>
        <p className="note">This opens WhatsApp with your message ready. Nothing is sent until you press send there.</p>
      </form>
    </div></section>
  );
}
