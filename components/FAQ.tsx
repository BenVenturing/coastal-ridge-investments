interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
}

export function FAQ({ items }: FAQProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-2xl border border-ink/10 bg-white p-6"
        >
          <summary className="cursor-pointer list-none text-lg font-semibold text-ink">
            <span>{item.question}</span>
          </summary>
          <p className="mt-3 text-sm text-slate">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
