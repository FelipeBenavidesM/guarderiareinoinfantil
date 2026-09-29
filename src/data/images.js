/**
 * IMÁGENES — reemplázalas fácilmente
 * ------------------------------------------------------------------
 * Cada valor de IMAGES de abajo es un placeholder generado en código
 * (no apunta a ninguna página web), pensado solo para que veas dónde
 * va cada foto mientras arman el sitio.
 *
 * Cómo poner tus propias fotos (la forma recomendada en un proyecto
 * como este):
 *   1) Copiá tus archivos a la carpeta  src/assets/  (creala si no
 *      existe), por ejemplo:  src/assets/comunidad.jpg
 *   2) Arriba de este archivo agregá un import, por ejemplo:
 *        import comunidad from "../assets/comunidad.jpg";
 *   3) En el objeto IMAGES, reemplazá el valor de esa clave por la
 *      variable importada:
 *        comunidad: comunidad,
 *
 * También podés simplemente pegar una URL (string) si ya tenés la
 * foto subida a algún hosting.
 * ------------------------------------------------------------------
 */

function placeholder(label, w = 400, h = 300, bg = "#E9F7F5", fg = "#12A99C") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${Math.max(
    14,
    Math.round(h * 0.075)
  )}" fill="${fg}" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const IMAGES = {
  comunidad: placeholder("Foto: Comunidad", 520, 400, "#E9F7F5", "#12A99C"),
  festividad1: placeholder("Foto: Festividad 1", 400, 320, "#FCE4F1", "#E91E8C"),
  festividad2: placeholder("Foto: Festividad 2", 400, 320, "#FCE4F1", "#E91E8C"),
  cumpleanos: placeholder("Foto: Cumpleaños", 460, 360, "#FFEEDC", "#FF8C42"),
  espacio1: placeholder("Primer Nivel Sala 1 (1)", 320, 220, "#E4F3FF", "#2E9FE6"),
  espacio2: placeholder("Primer Nivel Sala 1 (2)", 320, 220, "#E4F3FF", "#2E9FE6"),
  espacio3: placeholder("Primer Nivel Sala 2 (1)", 320, 220, "#E4F3FF", "#2E9FE6"),
  espacio4: placeholder("Primer Nivel Sala 2 (2)", 320, 220, "#E4F3FF", "#2E9FE6"),
  espacio5: placeholder("Segundo Nivel Sala 2 (1)", 320, 220, "#F1EBFF", "#7C4DFF"),
  espacio6: placeholder("Segundo Nivel Sala 3 (1)", 320, 220, "#F1EBFF", "#7C4DFF"),
  espacio7: placeholder("Patio Juego (1)", 320, 220, "#E7F9EC", "#22C55E"),
  espacio8: placeholder("Patio Juego (2)", 320, 220, "#E7F9EC", "#22C55E"),
};
