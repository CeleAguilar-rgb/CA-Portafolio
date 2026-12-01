# Celeste Aguilar · Portafolio v2

Portafolio personal pensado como una revista vintage que se hojea con scroll: cada sección es una escena a pantalla completa que entra encima de la anterior con su propia transición.

## Stack

- React 19 + Vite
- react-router v7 (rutas por proyecto)
- motion (animaciones de interfaz)
- Fraunces y Nunito, servidas desde el propio sitio
- Publicado en Vercel

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # build de producción en dist/
npm run lint
```

### Probar en el celular

Con el celular en la misma red Wi-Fi:

```bash
npm run preview:lan   # build de producción servido en la red local
```

Abre en el celular la dirección `Network:` que imprime la terminal (algo como `http://192.168.x.x:4173`). Usa `preview:lan` y no `dev:lan` para medir: el servidor de desarrollo no optimiza imágenes ni junta archivos.

## Estructura

Las decisiones de arquitectura y diseño están en [CLAUDE.md](CLAUDE.md).
