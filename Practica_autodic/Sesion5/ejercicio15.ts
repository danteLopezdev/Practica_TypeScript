/* ============================================================
 * 5. Control de acceso por roles
 * ============================================================ */
type Rol = "admin" | "editor" | "invitado";

const PERMISOS = {
  admin: ["leer", "escribir", "borrar", "gestionar_usuarios"],
  editor: ["leer", "escribir"],
  invitado: ["leer"],
} as const satisfies Record<Rol, readonly string[]>;

type Permiso = (typeof PERMISOS)[Rol][number];

function esRol(x: unknown): x is Rol {
  // hasOwn rechaza "toString", "__proto__", etc.
  return typeof x === "string" && Object.hasOwn(PERMISOS, x);
}

// Devuelve boolean y no "rol is Rol": un false no significa que el rol sea inválido
function puede(rol: unknown, permiso: Permiso): boolean {
  if (!esRol(rol)) return false; // negar por defecto
  const lista: readonly Permiso[] = PERMISOS[rol];
  return lista.includes(permiso);
}

const forma = objeto({ userId: numero, rol: texto });
type Sesion = { userId: number; rol: Rol };

function leerSesion(json: string): Result<Sesion, string> {
  let dato: unknown;
  try {
    dato = JSON.parse(json);
  } catch {
    return err("JSON inválido");
  }
  return andThen(forma(dato), ({ userId, rol }): Result<Sesion, string> =>
    esRol(rol) ? ok({ userId, rol }) : err(`rol desconocido: ${rol}`),
  );
}

{
  console.log("\n--- 5 ---");
  const entradas = [
    '{"userId": 1, "rol": "editor"}',
    '{"userId": 2, "rol": "root"}',
    '{"userId": 3, "rol": "toString"}',
    '{"rol": "admin"}',
    "no es json",
  ];
  for (const json of entradas) {
    const s = leerSesion(json);
    console.log(
      s.ok
        ? `${s.valor.rol}: escribir=${puede(s.valor.rol, "escribir")}, borrar=${puede(s.valor.rol, "borrar")}`
        : `Denegado: ${s.error}`,
    );
  }
  console.log("root puede leer:", puede("root", "leer"));

  const comprobaciones = () => {
    // @ts-expect-error: el permiso no existe
    puede("admin", "volar");
  };
}