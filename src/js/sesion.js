import { guardar, leer } from "./almacen.js";

const USUARIOS = "zapaskitos:usuarios";
const SESION = "zapaskitos:sesion";
const ITERACIONES = 210000;

const aTexto = (bytes) => btoa(String.fromCharCode(...bytes));
const aBytes = (texto) => Uint8Array.from(atob(texto), (c) => c.charCodeAt(0));

async function resumir(contra, sal) {
  const clave = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(contra),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-512", salt: sal, iterations: ITERACIONES },
    clave,
    256
  );
  return aTexto(new Uint8Array(bits));
}

const buscar = (usuario) =>
  leer(USUARIOS, []).find((u) => u.usuario.toLowerCase() === usuario.toLowerCase());

export async function registrar({ nombre, apellido, usuario, contra }) {
  if (buscar(usuario)) return false;

  const sal = crypto.getRandomValues(new Uint8Array(16));
  const resumen = await resumir(contra, sal);
  const nuevo = { nombre, apellido, usuario, sal: aTexto(sal), resumen };

  guardar(USUARIOS, [...leer(USUARIOS, []), nuevo]);
  guardar(SESION, usuario);
  return true;
}

export async function ingresar(usuario, contra) {
  const cuenta = buscar(usuario);
  if (!cuenta || (await resumir(contra, aBytes(cuenta.sal))) !== cuenta.resumen) return false;

  guardar(SESION, cuenta.usuario);
  return true;
}

export const usuarioActual = () => leer(SESION, null);

export function nombreCompleto() {
  const cuenta = buscar(usuarioActual() ?? "");
  return cuenta ? `${cuenta.nombre} ${cuenta.apellido}` : "";
}

export const salir = () => localStorage.removeItem(SESION);
