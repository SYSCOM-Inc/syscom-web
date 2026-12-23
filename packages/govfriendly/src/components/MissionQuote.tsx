import { company } from '@shared/data/company';

// The mission as Ted speaks it (all-hands, Dec 2026): three phrases, the first and third stressed,
// the middle one and the joining "and" said plainly.
const phrases: Array<{ text: string; stress: boolean }> = [
  { text: 'To create and deliver the right technology solutions', stress: true },
  { text: ' by teaming with our customers to understand their business needs and ', stress: false },
  { text: 'empower them to achieve their goals.', stress: true },
];

// If the mission wording ever changes in company.ts, show it plainly rather than an out-of-date split.
const matches = phrases.map((p) => p.text).join('') === company.mission;

/** Mission text with the spoken stress; `stressClass` colors the stressed phrases for the background it sits on. */
export default function MissionQuote({ stressClass = 'text-teal' }: { stressClass?: string }) {
  if (!matches) return <>&ldquo;{company.mission}&rdquo;</>;
  return (
    <>
      &ldquo;
      {phrases.map((p) =>
        p.stress ? (
          <strong key={p.text} className={`font-bold ${stressClass}`}>
            {p.text}
          </strong>
        ) : (
          <span key={p.text} className="font-normal">
            {p.text}
          </span>
        ),
      )}
      &rdquo;
    </>
  );
}
