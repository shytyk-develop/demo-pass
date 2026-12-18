import { faq, questions } from "@/content/site";

export function Faq() {
  return (
    <section className="section columns" id="questions">
      <h2>{faq.title}</h2>
      <div className="questions">
        {questions.map((item) => (
          <details key={item.id}>
            <summary>
              {item.question}
              <svg viewBox="0 0 16 10" aria-hidden="true">
                <path d="m2 2 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
