import "./BrowserFrame.css";

/** Captura dentro de una ventana de navegador (barra con tres puntos). */
export default function BrowserFrame({ children, className = "" }) {
  return (
    <div className={`browser ${className}`.trim()}>
      <div className="browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {children}
    </div>
  );
}
