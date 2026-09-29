# Reino Infantil — sitio web

Proyecto React (Vite) que replica el sitio de Guardería Reino Infantil, con
las 5 páginas originales, navegación real por URL y un botón de WhatsApp en
vez de formulario de contacto.

## 🚧 Modo "en construcción"

Ahora mismo el sitio muestra una página de "en construcción" (con el logo,
el castillo y un botón de WhatsApp) en **todas las URLs**, para que nadie
vea las fotos placeholder ni el contenido a medio terminar mientras seguís
trabajando.

Cuando esté todo listo (fotos reales puestas, textos revisados), abrí
**`src/data/config.js`** y cambiá:

```js
export const UNDER_CONSTRUCTION = true;
```

a `false`. Con eso vuelve el sitio completo con sus 5 páginas — no hace
falta tocar nada más.

## Cómo correrlo

Necesitás [Node.js](https://nodejs.org) instalado (18 o superior).

```bash
npm install
npm run dev
```

Abrí la URL que te muestra la terminal (normalmente `http://localhost:5173`).

Para generar la versión de producción (la carpeta que subís a tu hosting):

```bash
npm run build
```

Esto genera una carpeta `dist/` lista para subir a cualquier hosting está
tico (Netlify, Vercel, cPanel, etc.). Podés previsualizar ese build con
`npm run preview`.

## Estructura del proyecto

```
src/
  data/
    theme.js      → colores del sitio y datos de WhatsApp (todo en un solo lugar)
    content.js     → todos los textos (festividades, precios, horarios, etc.)
    images.js      → todas las imágenes (ver más abajo cómo reemplazarlas)
    config.js       → el interruptor de "en construcción" (ver arriba)
  components/       → piezas reutilizables (Header, Footer, tablas, botón de WhatsApp, etc.)
  pages/            → una página por archivo (Home, Actividades, Espacios, Valores, Contacto, ComingSoon)
  App.jsx           → arma las rutas (qué página se muestra en cada URL)
  main.jsx          → punto de entrada de React
  index.css         → tipografía y estilos base
```

## Cómo reemplazar las fotos

Todas las imágenes están centralizadas en **`src/data/images.js`**. Ahora
mismo son placeholders generados en código (no apuntan a ninguna web), cada
uno con una etiqueta que te dice qué foto va ahí (ej: "Foto: Comunidad").

Para poner tus propias fotos:

1. Copiá tus archivos a una carpeta `src/assets/` (creala si no existe).
2. Arriba de `src/data/images.js` agregá un import por cada foto, por ejemplo:
   ```js
   import comunidad from "../assets/comunidad.jpg";
   ```
3. En el objeto `IMAGES`, reemplazá el valor de esa clave por la variable
   importada:
   ```js
   export const IMAGES = {
     comunidad: comunidad,
     ...
   };
   ```

También podés simplemente pegar una URL (string) si ya tenés la foto subida
a algún hosting — no hace falta que sea local.

## Cómo cambiar el número de WhatsApp

Está en **`src/data/theme.js`**, en `WHATSAPP_NUMBER` (formato
`56912345678`, sin `+` ni espacios) y `WHATSAPP_NUMBER_DISPLAY` (el que se
ve en pantalla). El mensaje precargado del botón se edita en
`WHATSAPP_MESSAGE`, en el mismo archivo.

## Cómo cambiar colores

Todos los colores del sitio están en el objeto `C` dentro de
`src/data/theme.js`. Cambiar un valor ahí actualiza ese color en todo el
sitio.
