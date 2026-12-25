import s from "./faq.module.css";

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className={`paper section ${s.faq}`}>
      <h2>{title}</h2>
      <div>
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary>
              {q}
              <i aria-hidden />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
