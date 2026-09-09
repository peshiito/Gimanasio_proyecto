import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center" }}>
      <div className="container">
        <span className="eyebrow" style={{ justifyContent: "center" }}>
          Error 404
        </span>
        <h1 style={{ fontSize: "clamp(3rem, 8vw, 6rem)", margin: "0.8rem 0" }}>Esta página se fue a entrenar</h1>
        <p style={{ color: "var(--ink-muted)", maxWidth: "50ch", margin: "0 auto 2rem" }}>
          No encontramos lo que buscabas. Volvé al inicio o escribinos si creés que es un error.
        </p>
        <Button to="/">Volver al inicio</Button>
      </div>
    </section>
  );
}
