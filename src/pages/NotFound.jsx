import { Link } from "react-router";

export default function NotFound() {
  return (
    <main data-tone="paper" style={{ minHeight: "100svh", display: "grid", placeItems: "center", textAlign: "center", padding: "0 var(--gutter)" }}>
      <div>
        <h1 className="wonk" style={{ fontSize: "clamp(80px, 16vw, 220px)", fontWeight: 500 }}>
          4<em>0</em>4
        </h1>
        <p>Esta página no está en este número.</p>
        <Link to="/">Volver a la portada</Link>
      </div>
    </main>
  );
}
