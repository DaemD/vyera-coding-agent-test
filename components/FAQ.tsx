export type FaqItem = { question: string; answer: string };

export function FAQ({ title = "Frequently asked questions", items }: { title?: string; items: FaqItem[] }) {
  return (
    <section>
      <h2>{title}</h2>
      <dl className="faq">
        {items.map((item) => (
          <div key={item.question}>
            <dt>{item.question}</dt>
            <dd>{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
