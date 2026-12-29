import { site } from '@/lib/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer><div className="wrap">
      <a className="brand" href="#track" aria-label="Aura+, back to the start"><Logo /><span>Aura+</span></a>
      <ul className="soc">{site.social.map(({ name, url }) => <li key={name}><a href={url} target="_blank" rel="noopener">{name}</a></li>)}</ul>
      <p>© {new Date().getFullYear()} Aura+</p>
    </div></footer>
  );
}
