/* Guarda el juego entero en el teléfono: así se abre al instante y sin conexión. Viene de Cuatro Mundos.
   Cada versión tiene su propio almacén. La nueva se descarga aparte, cada archivo se comprueba con su huella, y solo entra entera
   y cuando el juego lo pide (aplicacion.js): nunca se mezclan dos versiones ni se corta una partida. Lo de /api/ no se guarda jamás.
   La versión y la lista las escribe herramientas/publicar.mjs. */
const VERSION = '28c31c0710', ARCHIVOS = {"assets/index-BzjaJomn.js":"42e1c7ed9682","assets/index-DqFnkEGw.css":"49ec44885394","gatonegro/barro.png":"8aee00cb378d","gatonegro/cara.png":"6caf71b59fca","gatonegro/ceja.png":"79b8f5d39686","gatonegro/edad-0.webp":"94ac1683d71a","gatonegro/edad-1.webp":"0c1ee88a4a39","gatonegro/edad-2.webp":"e3f8bfad6261","gatonegro/forma.bin":"e530a2f2b312","gatonegro/forma.json":"206cc0418a0f","gatonegro/ojo.webp":"da5170d92731","gatonegro/piel.webp":"6714aa93bc9c","gatonegro/ropa.bin":"48fdbe43f744","gatonegro/ropa.json":"9f04995f3e08","gatonegro/sitio.json":"bb7d20e2033e","iconos/apple-180.png":"4454947cee21","iconos/icono-192.png":"ba1354663f0c","iconos/icono-512.png":"4b1095305f2d","iconos/recortable-512.png":"d57bc0dc1a95","index.html":"1550fa5713ec","leon/barro.png":"cb78a3c3e67b","leon/ceja.png":"bb4ab3e5debb","leon/edad-0.webp":"8be4cdfcf414","leon/edad-1.webp":"0407fb124760","leon/edad-2.webp":"6b791b2c86ff","leon/forma.bin":"7c8495a01e05","leon/forma.json":"c361835db16b","leon/ojo.webp":"40d5617e830f","leon/piel.webp":"45b397701e34","leon/ropa.bin":"208db0c8637f","leon/ropa.json":"9f04995f3e08","leon/sitio.json":"bb7d20e2033e","licencias.txt":"ab8f3b508855","manifest.json":"44bcccf6ab39","picozapato/barro.png":"10370f814d07","picozapato/ceja.png":"79b8f5d39686","picozapato/edad-0.webp":"3919a49b8af6","picozapato/edad-1.webp":"17421001dd3d","picozapato/edad-2.webp":"05e918b0082d","picozapato/forma.bin":"884fad77a52e","picozapato/forma.json":"020bcb9fe857","picozapato/ojo.webp":"40d5617e830f","picozapato/piel.webp":"e8a8977126b7","picozapato/ropa.bin":"1d74fc483a1a","picozapato/ropa.json":"12a8ded6770d","picozapato/sitio.json":"1cc5f85d4909","siames/barro.png":"f0bbc36b515c","siames/ceja.png":"79b8f5d39686","siames/edad-0.webp":"2b63fb69a559","siames/edad-1.webp":"99de39503145","siames/edad-2.webp":"a74b6d433994","siames/forma.bin":"9ba1a9f57cb3","siames/forma.json":"421b63806dbb","siames/ojo.webp":"40d5617e830f","siames/piel.webp":"f9085a270333","siames/ropa.bin":"d9f2613e0f5d","siames/ropa.json":"9f04995f3e08","siames/sitio.json":"bb7d20e2033e","tigre/amor.png":"b85ba0898699","tigre/barro.png":"f3f6a27aa91b","tigre/ceja.png":"9e878a49539b","tigre/cielo_dia.webp":"f767c75a0f5d","tigre/cielo_noche.webp":"66618ec902b5","tigre/edad-0.webp":"377237ab91e7","tigre/edad-1.webp":"7bfe93842c7d","tigre/edad-2.webp":"648e111012fd","tigre/forma.bin":"2a7da6f500f6","tigre/forma.json":"4d874dc9a87d","tigre/globo.png":"5711b6956a59","tigre/ojo.webp":"40d5617e830f","tigre/piel.webp":"f0d0bcaa6d65","tigre/ropa.bin":"ecb8e5cacd07","tigre/ropa.json":"9f04995f3e08","tigre/sitio.json":"bb7d20e2033e","tigre/zeta.png":"53c8dd292b82"};
// las dos copias públicas comparten dirección (edviso.github.io) y este almacén: la de Android lleva otro nombre, para que ninguna borre lo de la otra
const MIO = 'pasos-walkpet-', ALMACEN = MIO + VERSION, AQUI = new URL('./', location).pathname;

const huella = async (datos) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', datos), 0, 6), (b) => b.toString(16).padStart(2, '0')).join('');

/** Un archivo que coincide con su huella: el de la versión anterior si no ha cambiado o, si no, el de la red. */
async function traer(nombre, suya, viejos) {
  for (const v of viejos) { const r = await v.match(nombre); if (r && await huella(await r.clone().arrayBuffer()) === suya) return r; }
  for (const cache of ['default', 'reload']) {            // si lo que había guardado el navegador no sirve, se pide otra vez sin mirarlo
    const r = await fetch(`${nombre}?v=${VERSION}`, { cache, priority: 'low' }), datos = r.ok ? await r.arrayBuffer() : null;
    if (datos && await huella(datos) === suya) return new Response(datos, { headers: ['content-type', 'content-security-policy'].filter((h) => r.headers.has(h)).map((h) => [h, r.headers.get(h)]) });
  }
  throw new Error(`No llegó bien ${nombre}`);
}

addEventListener('install', (e) => e.waitUntil((async () => {
  const mio = await caches.open(ALMACEN), viejos = await Promise.all((await caches.keys()).filter((k) => k.startsWith(MIO) && k !== ALMACEN).map((k) => caches.open(k)));
  // si una descarga anterior se quedó a medias, sigue donde iba; y si ahora falla alguno, espera a que los demás queden guardados
  const todos = await Promise.allSettled(Object.entries(ARCHIVOS).map(async ([nombre, suya]) => { if (!await mio.match(nombre)) await mio.put(nombre, await traer(nombre, suya, viejos)); }));
  const mal = todos.find((r) => r.status === 'rejected'); if (mal) throw mal.reason;
})()));

addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(MIO) && k !== ALMACEN) await caches.delete(k);
  await clients.claim();
})()));

addEventListener('message', (e) => { if (e.data === 'entra') skipWaiting(); });

addEventListener('fetch', (e) => {
  const { origin, pathname } = new URL(e.request.url), nombre = pathname.slice(AQUI.length) || 'index.html';
  if (e.request.method !== 'GET' || origin !== location.origin || !pathname.startsWith(AQUI) || !Object.hasOwn(ARCHIVOS, nombre)) return;
  e.respondWith(caches.open(ALMACEN).then((a) => a.match(nombre)).then((r) => r ?? fetch(e.request)));
});
