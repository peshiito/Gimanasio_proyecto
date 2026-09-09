import { useEffect, useRef, useState } from "react";

// Se revela al entrar en viewport (scrolleando para abajo o para arriba) y
// queda visible: no vuelve a ocultarse al pasar de largo hacia abajo, para
// no hacer parpadear/desaparecer contenido ya leído mientras se sigue
// scrolleando la página.
export default function Reveal({ children, as, className = "", delay = 0, style }) {
  const Tag = as || "div";
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${visible ? "reveal--visible" : ""} ${className}`.trim()} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </Tag>
  );
}
