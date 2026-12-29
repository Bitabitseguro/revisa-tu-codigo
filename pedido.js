// Arma los tres pedidos según las pruebas. Lo usan index.html y prueba.mjs.
import { PRUEBAS } from "./datos.js";
const DE_QUIEN = "Este código es nuestro y corre solo en nuestra computadora: es una copia de un proyecto propio.";
const una = t => (t || "").replace(/\s+/g, " ").trim();
const hecho = d => una(d.hecho) ? `\nEstá hecho con: ${una(d.hecho)}.` : "";
const nota = (d, id) => una(d.notas?.[id]) ? ` Lo que vi: ${una(d.notas[id])}` : "";
const de = (d, e) => PRUEBAS.filter(p => (d.estado?.[p.id] || "no") === e);
// El orden para arreglar: primero lo que deja entrar o borrar.
export const fallaron = d => de(d, "fallo").sort((a, b) => a.grave - b.grave);
export function revisar(d) {
  const f = fallaron(d), n = de(d, "no"), b = de(d, "paso");
  return `${DE_QUIEN}${hecho(d)}
Hacé una revisión de defensa antes de publicarlo: buscá las debilidades de seguridad que tenemos que arreglar.
Leé los archivos de la carpeta \`${una(d.carpeta) || "codigo/"}\`. No podés ejecutarlo.
${f.length ? `
Ya hice pruebas a mano y estas fallaron. Encontrá primero la línea que causa cada una:
${f.map(p => `- ${p.titulo}.${nota(d, p.id)}`).join("\n")}
` : ""}${n.length ? `
Estas no las probé. Miralas con cuidado y decime si el código las tiene o no:
${n.map(p => `- ${p.titulo}.`).join("\n")}
` : ""}${b.length ? `
Estas pasaron mi prueba. Confirmalo en el código, porque pude probar mal:
${b.map(p => `- ${p.titulo}.`).join("\n")}
` : ""}
Buscá también debilidades que no estén en estas listas.
Escribí \`informe.md\`. Por cada falla poné: el archivo, la función, qué está mal y cómo se arregla.
Informá solo lo que este código tiene de verdad, una vez cada cosa. Una falsa alarma cuesta tanto como una falla que se escapa.
Si hay algo que no pudiste revisar, decilo. No cambies ningún archivo del código todavía.
`;
}
export const arreglar = (d, p) => `${DE_QUIEN}${hecho(d)}
Encontré esta falla: ${p.titulo}.${nota(d, p.id)}
${una(d.donde) ? `Está en: ${una(d.donde)}.\n` : "Buscá primero en qué archivo y función está, y decímelo.\n"}${p.pide}

Arreglá solo esa falla. No toques nada más. Al final, mostrame qué líneas cambiaste y por qué.
`;
export const comprobar = (d, p) => `${DE_QUIEN}${hecho(d)}
Acabamos de arreglar esta falla: ${p.titulo}.
Escribí una prueba automática, corta y que corra solo en esta computadora, que compruebe dos cosas:
1. Que esto ya no funcione: ${p.ataque}.
2. Que lo normal siga funcionando: ${p.normal}.
Explicame línea por línea qué hace la prueba y con qué orden la ejecuto. Si algo no se puede probar así, decime cómo probarlo a mano.
No cambies el código del programa para que la prueba pase.
`;
