import "./Marquee.css";

export default function Marquee({ items, speed = 32 }) {
  return (
    <div className="marquee">
      <div className="marquee__track" style={{ "--marquee-duration": `${speed}s` }}>
        {[...items, ...items].map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__dot" aria-hidden="true">
              •
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
