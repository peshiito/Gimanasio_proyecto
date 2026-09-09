import { terms } from "../content/siteContent";
import "./Terms.css";

export default function Terms() {
  return (
    <article className="section">
      <div className="container terms">
        <span className="eyebrow">{terms.eyebrow}</span>
        <h1>{terms.title}</h1>
        <p className="mono terms__updated">{terms.updatedAt}</p>

        {terms.sections.map((section) => (
          <section key={section.title} className="terms__section">
            <h2>{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
