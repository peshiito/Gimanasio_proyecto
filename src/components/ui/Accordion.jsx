import { ChevronDownIcon } from "../icons/Icons";
import "./Accordion.css";

export default function Accordion({ items }) {
  return (
    <div className="accordion">
      {items.map((item) => (
        <details className="accordion__item" key={item.question}>
          <summary className="accordion__trigger">
            <span>{item.question}</span>
            <ChevronDownIcon className="accordion__chevron" size={20} />
          </summary>
          <div className="accordion__panel">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
