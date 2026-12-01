import "./ProgressBar.css";

// Lee --scroll-progress, que escribe el motor en <html>; no re-renderiza con el scroll.
export default function ProgressBar() {
  return <div className="progress-bar" aria-hidden="true" />;
}
