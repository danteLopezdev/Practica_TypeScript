/* ============================================================
 * 2. Resultado sin excepciones
 * ============================================================ */
type Result<T, E> = { ok: true; valor: T } | { ok: false; error: E };

const ok = <T>(valor: T): Result<T, never> => ({ ok: true, valor });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

function map<T, U, E>(r: Result<T, E>, fn: (v: T) => U): Result<U, E> {
  return r.ok ? ok(fn(r.valor)) : r;
}

function andThen<T, U, E, F>(
  r: Result<T, E>,
  fn: (v: T) => Result<U, F>,
): Result<U, E | F> {
  return r.ok ? fn(r.valor) : r;
}

type Registro = { email: string; edad: number; password: string };

type ErrorRegistro =
  | { tipo: "email"; recibido: string }
  | { tipo: "edad"; minima: number }
  | { tipo: "password"; largoMinimo: number };

function validarEmail(r: Registro): Result<Registro, ErrorRegistro> {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)
    ? ok(r)
    : err({ tipo: "email", recibido: r.email });
}

function validarEdad(r: Registro): Result<Registro, ErrorRegistro> {
  return Number.isInteger(r.edad) && r.edad >= 18 ? ok(r) : err({ tipo: "edad", minima: 18 });
}

function validarPassword(r: Registro): Result<Registro, ErrorRegistro> {
  return r.password.length >= 8 ? ok(r) : err({ tipo: "password", largoMinimo: 8 });
}

// Se detiene en el primer error
function validarRegistro(r: Registro): Result<Registro, ErrorRegistro> {
  return andThen(andThen(validarEmail(r), validarEdad), validarPassword);
}

function describirError(e: ErrorRegistro): string {
  switch (e.tipo) {
    case "email":
      return `Email inválido: ${e.recibido}`;
    case "edad":
      return `Debes tener al menos ${e.minima} años`;
    case "password":
      return `La contraseña necesita ${e.largoMinimo} caracteres`;
    default:
      return assertNever(e);
  }
}

{
  console.log("\n--- 2 ---");
  const casos: Registro[] = [
    { email: "ana@mail.com", edad: 20, password: "12345678" },
    { email: "ana", edad: 20, password: "12345678" },
    { email: "ana@mail.com", edad: 15, password: "12345678" },
    { email: "ana@mail.com", edad: 20, password: "123" },
  ];
  for (const caso of casos) {
    const r = map(validarRegistro(caso), (v) => `Registrado: ${v.email}`);
    console.log(r.ok ? r.valor : describirError(r.error));
  }
}