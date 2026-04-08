const fs  = require ('fs');
const path  = require ('path');

// Ruta absoluta al archivo de datos
const RUTA = path.join(__dirname, '../data/usuarios.json');
// Lee el archivo y retorna el arreglo de usuarios
function leerUsuarios() {
 const contenido = fs.readFileSync(RUTA, 'utf-8');
 return JSON.parse(contenido);
}
// Sobreescribe el archivo con el arreglo actualizado
function guardarUsuarios(usuarios) {
 fs.writeFileSync(RUTA, JSON.stringify(usuarios, null, 2));
}
module.exports = { leerUsuarios, guardarUsuarios };

/* * -------------------------------------------------------
 * INVESTIGACIÓN: Operaciones Síncronas vs Asíncronas (fs)
 * -------------------------------------------------------
 * * 1. Operaciones Síncronas (readFileSync / writeFileSync):
 * - Son BLOQUEANTES. Detienen todo el "Event Loop" de Node.js.
 * - Si un archivo es pesado o el disco está lento, el servidor 
 * NO puede atender a ningún otro usuario hasta que termine.
 * - Ejemplo: Si 10 personas entran al tiempo, la 10ma tiene 
 * que esperar a que pasen las 9 anteriores.
 * * 2. Operaciones Asíncronas (fs.promises / readFile):
 * - Son NO BLOQUEANTES. Delegan la tarea al sistema operativo.
 * - El servidor sigue libre para responder otras peticiones 
 * mientras el archivo se lee o escribe en "segundo plano".
 * - Es el estándar para aplicaciones en PRODUCCIÓN (reales).
 * * CONCLUSIÓN: Para ejercicios simples funcionan las síncronas, 
 * pero en una API real siempre usaremos 'fs.promises' con 
 * async/await para que el servidor sea rápido y eficiente.
 * -------------------------------------------------------
 */