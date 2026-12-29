// Every detail people see on the site. Change it here once.
// Also update public/aura-plus.vcf, the card behind "Save contact".
export const site = {
  name: 'Aura+',
  url: 'https://auraplus.lk',
  tagline: 'Branding and advertising studio in Jaffna',
  phone: '+94 70 583 6859',
  phoneLink: 'tel:+94705836859',
  whatsapp: 'https://wa.me/94705836859',
  email: 'auraplus0001@gmail.com',
  address: 'No. 15/11, Sankiliyan Road, Nallur, Jaffna 40000, Sri Lanka',
  map: 'https://www.google.com/maps/search/?api=1&query=15%2F11+Sankiliyan+Road+Nallur+Jaffna+Sri+Lanka',
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/auraplus.production/' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61598380250513' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@auraplus' },
  ],
};

export type ServiceId = 'branding' | 'advertising' | 'video' | 'design';

export const services: { id: ServiceId; name: string; text: string; items: string[] }[] = [
  { id: 'branding', name: 'Branding', text: 'Give people a name, a look and a feeling they recognise straight away.', items: ['Logo design', 'Brand identity', 'Brand guidelines'] },
  { id: 'advertising', name: 'Advertising', text: 'Put one clear idea in front of the right people, wherever they scroll.', items: ['Campaign ideas', 'Social media', 'Ad creatives'] },
  { id: 'video', name: 'Video', text: 'Script, shoot, edit and music, made by one team from start to finish.', items: ['Video ads', 'Short films', 'Social videos'] },
  { id: 'design', name: 'Design', text: 'Use 3D, motion and the web to make a brand impossible to scroll past.', items: ['3D and motion', 'Motion websites', 'Graphic design'] },
];

export const steps = [
  { name: 'Listen', text: 'You tell us about the business, the customer and what has to change.' },
  { name: 'Find the idea', text: 'We shape one idea strong enough to carry everything else.' },
  { name: 'Make it', text: 'We design, write, shoot, edit and score it under one roof.' },
  { name: 'Launch it', text: 'It goes out as one clear brand, on every screen you need.' },
];

export const film = {
  client: 'Renzo Higher Education Academy',
  clientUrl: 'https://renzobro.com/',
  full: '/video/renzo-full-1080p.mp4',
  phone: '/video/renzo-phone-720p.mp4',
  preview: '/video/renzo-preview-silent.mp4',
  cover: '/video/renzo-cover.jpg',
};
