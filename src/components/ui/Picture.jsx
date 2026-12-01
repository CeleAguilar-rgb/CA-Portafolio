/**
 * <picture> a partir de una imagen importada con `?shot` o `?portrait` (vite-imagetools).
 * sizes: ancho que ocupa en pantalla, para que el navegador elija el archivo justo.
 */
export default function Picture({ src, alt, sizes = "100vw", loading = "lazy", className, imgClassName }) {
  if (!src) return null;
  const { sources, img } = src;
  return (
    <picture className={className}>
      {sources.avif && <source type="image/avif" srcSet={sources.avif} sizes={sizes} />}
      {sources.webp && <source type="image/webp" srcSet={sources.webp} sizes={sizes} />}
      <img
        className={imgClassName}
        src={img.src}
        srcSet={sources.jpeg ?? sources.jpg}
        sizes={sizes}
        width={img.w}
        height={img.h}
        alt={alt}
        loading={loading}
        decoding="async"
      />
    </picture>
  );
}
