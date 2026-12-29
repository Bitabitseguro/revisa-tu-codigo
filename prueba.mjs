// node prueba.mjs -> comprueba los pedidos, los datos y que no falten archivos
import assert from "node:assert"; import { readFileSync as lee, existsSync } from "node:fs";
import { PRUEBAS, PREPARA, SANA, TODO, DICCIONARIO, orden } from "./datos.js"; import { revisar, arreglar, comprobar, fallaron } from "./pedido.js";
const limpio = t => assert(!/undefined|\[object|\n\n\n/.test(t), t);
assert.equal(new Set(PRUEBAS.map(p => p.id)).size, 11); assert.equal(PRUEBAS.filter(p => p.vio && p.n !== "+").length, 6);
for (const e of ["no", "fallo", "paso"]) limpio(revisar({ estado: Object.fromEntries(PRUEBAS.map(p => [p.id, e])) }));
const d = { estado: { freno: "fallo", sql: "fallo", admin: "paso" }, notas: { sql: "sale\n otro usuario" }, hecho: "Node con Express", carpeta: "", donde: "" }, r = revisar(d);
limpio(r); assert(r.includes("Inyección SQL. Lo que vi: sale otro usuario") && r.includes("`codigo/`") && r.includes("Node con Express")); assert.equal(r.split("Inyección SQL").length, 2);
assert.deepEqual(fallaron(d).map(p => p.id), ["sql", "freno"]);
for (const p of PRUEBAS) { limpio(arreglar(d, p)); limpio(comprobar(d, p)); assert(arreglar({}, p).includes("Arreglá solo esa falla")); for (const o of p.ordenes) { assert(o.falla && o.p.length, p.id); for (const [, f] of o.t.matchAll(/@datos\/([\w-]+\.json)/g)) JSON.parse(lee("practica/datos/" + f, "utf8")); } }
const txt = f => lee(f, "utf8").replace(/\s+/g, ""); // cada línea mala y buena tiene que estar de verdad en la práctica
const con = ["api_views/users.py", "api_views/books.py", "api_views/main.py", "models/user_model.py", "config.py", "app.py"], junta = c => con.map(f => txt(`practica/${c}/${f}`)).join("");
const MALA = junta("con-fallas"), BUENA = junta("arreglado"), hay = (t, todo, q) => { for (const l of t.split("\n")) { const x = l.split("#")[0].split("…")[0].replace(/\s+/g, "").replace(/^SECRET_KEY=/, "['SECRET_KEY']="); if (x && !x.startsWith("pythoncrear")) assert(todo.includes(x), q + ": " + l); } };
for (const p of PRUEBAS) { if (p.id !== "largo") hay(p.mala, MALA, "mala " + p.id); hay(p.buena, BUENA, "buena " + p.id); }
assert.equal(orden("curl x\npython y", true), "curl.exe x\npython y"); assert.equal(orden("curl x\npython y", false), "curl x\npython3 y"); assert(PREPARA.length && SANA.length && TODO.length && DICCIONARIO.length > 30);
if (existsSync("index.html")) for (const [, x] of lee("index.html", "utf8").matchAll(/(?:src|href)="((?!https?:|#|mailto:)[^"$]+)"/g)) assert(existsSync(x), "falta " + x);
console.log("todo coincide");
