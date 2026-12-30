import { FAQ_ITEMS } from "@/data/site";
import styles from "./ProcessFaq.module.css";

export function ProcessFaq() {
  return (
    <section className={`block wrap ${styles.faq}`} id="faq" aria-labelledby="faq-title">
      <div>
        <div className="eyebrow">FAQ</div>
        <h2 id="faq-title">Common<br/><em>questions.</em></h2>
      </div>
      <div>
        {FAQ_ITEMS.map(({question,answer}) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
