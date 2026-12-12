/* faq: real buying questions (native <details>); items come in as a prop so
   each page can show the set that fits it */

import { useSiteContent } from '../site-content.jsx';

export default function Faq({ items }) {
  const { content } = useSiteContent();
  const faqs = items ?? content.faqs;

  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <h2 className="m-text-3 faq__title" id="faq-title" data-8b-motion="rise">Fair questions<span className="m-dot" aria-hidden="true"></span></h2>
      <div className="faq__list" data-8b-items=":scope > details">
        {faqs.map((item, index) => (
          <details className="faq__item" key={index}><summary className="m-text-7">{item.question}<span className="faq__mark" aria-hidden="true"></span></summary><p className="m-text faq__answer">{item.answer}</p></details>
        ))}
      </div>
    </section>
  );
}
