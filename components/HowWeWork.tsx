import { FOLDS, LOGO_PATH } from '@/lib/shapes';
import { steps } from '@/lib/site';

export default function HowWeWork() {
  return (
    <section id="how" className="sky"><div className="wrap">
      <h2>Four folds, from idea to launch.</h2>
      <ol className="steps">
        {steps.map(({ name, text }, i) => (
          <li key={name}>
            {FOLDS[i] ? (
              <svg viewBox="-320 -320 640 640" aria-hidden="true">{FOLDS[i].map((d) => <path key={d} d={d} />)}</svg>
            ) : (
              <svg viewBox="480.5 5 640 640" aria-hidden="true"><path className="one" fillRule="evenodd" d={LOGO_PATH} /></svg>
            )}
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div></section>
  );
}
