# TypeScript - Sesión 3: Type Guards

## Ideas clave

- `valor is Curso` es una promesa: TypeScript **no verifica** que el cuerpo del guard la cumpla.
- `typeof null === "object"`, así que siempre hay que descartar `null`.
- `in` reduce uniones según la propiedad. Con propiedades opcionales conviene preguntar por una obligatoria o usar una unión discriminada.
- `never` permite detectar casos sin cubrir en una unión.
- `typeof NaN` y `typeof Infinity` devuelven `"number"`.
- **Validar el tipo no es validar el dato.** `-5` es un `number`, pero no son créditos válidos.

## Ejercicios

1. `esCurso(valor: unknown): valor is Curso`, validando propiedades y tipos.
2. Explicar y corregir un guard mentiroso (`typeof v === "object"`).
3. `presentar(Estudiante | Docente)` usando solo `in`.
4. Exhaustividad con `in` y `never`.
5. La trampa de las propiedades opcionales.
6. `estaDefinido<T>` para usar en `.filter()`.
7. `esArrayDe<T>`.
8. `tienePropiedad<K>` y refactor de `esCurso`.
9. `esResultado<T>` sobre `Resultado<T>`.
10. Reto final: `parsear<T>` para una API no confiable.

## Errores encontrados

| Error | Corrección |
|---|---|
| `esCurso` validaba `nota` en vez de `codigo` | Comprobar exactamente las propiedades de la interfaz |
| El guard estricto rechazaba cursos con `codigo` | Agregar `codigo` a las claves permitidas |
| Redefinía `Estudiante` y `Docente` | Usar las originales y distinguir con `"ciclo" in p` |

## Código final

Compila con `--strict`. El ejercicio 1 quedó resuelto en `esCursoV2`.

```ts
interface Curso { codigo: string; nombre: string; creditos: number; }
interface Estudiante { nombre: string; ciclo: number; matricular(c: Curso): void; }
interface Docente { nombre: string; especialidad: string; }

// ───── 2. El guard mentiroso ─────
// Falla porque typeof null === "object": el guard deja pasar null y
// null.nombre lanza TypeError. Además {} también pasaría, y
// {}.nombre.toUpperCase() fallaría igual. "v is Curso" es una promesa
// que TypeScript cree sin verificar.
function esCursoV2(v: unknown): v is Curso {
  return (
    typeof v === "object" && v !== null &&
    "codigo" in v && typeof v.codigo === "string" &&
    "nombre" in v && typeof v.nombre === "string" &&
    "creditos" in v && typeof v.creditos === "number"
  );
}
const dato: unknown = null;
if (esCursoV2(dato)) console.log(dato.nombre.toUpperCase());

// ───── 3. Estudiante o Docente ─────
function presentar(p: Estudiante | Docente): string {
  if ("ciclo" in p) return `${p.nombre} cursa el ciclo ${p.ciclo}`;
  return `${p.nombre} enseña ${p.especialidad}`;
}

// ───── 4. Exhaustividad ─────
interface Examen { puntaje: number; }
interface Practica { entregada: boolean; }
interface Proyecto { repositorio: string; }
interface Exposicion { tema: string; }
type Actividad = Examen | Practica | Proyecto | Exposicion;

function calificar(a: Actividad): string {
  if ("puntaje" in a) return `Examen: ${a.puntaje}`;
  if ("entregada" in a) return a.entregada ? "Práctica entregada" : "Práctica pendiente";
  if ("repositorio" in a) return `Proyecto: ${a.repositorio}`;
  // Si borras la línea siguiente, TypeScript avisa:
  // Type 'Exposicion' is not assignable to type 'never'
  if ("tema" in a) return `Exposición: ${a.tema}`;
  const nunca: never = a;
  return nunca;
}

// ───── 5. La trampa de las opcionales ─────
// Error 1: "beca" in p reduce a Alumno, pero beca sigue siendo
//          string | undefined.
// Error 2: un Alumno puede no tener beca, así que después del if p sigue
//          siendo Alumno | Egresado, y Alumno no tiene titulo.
interface Alumno { nombre: string; beca?: string; }
interface Egresado { nombre: string; titulo: string; }

// Forma A: preguntar por la propiedad obligatoria
function infoIn(p: Alumno | Egresado): string {
  if ("titulo" in p) return p.titulo;
  return p.beca?.toUpperCase() ?? "Sin beca";
}

// Forma B: unión discriminada
type Persona =
  | (Alumno & { tipo: "alumno" })
  | (Egresado & { tipo: "egresado" });

function infoTipo(p: Persona): string {
  if (p.tipo === "egresado") return p.titulo;
  return p.beca?.toUpperCase() ?? "Sin beca";
}

// ───── 6. estaDefinido<T> ─────
function estaDefinido<T>(v: T | null | undefined): v is T {
  return v !== null && v !== undefined; // conserva 0, "" y false
}
const lista: (Curso | null | undefined)[] = [{ codigo: "A1", nombre: "TS", creditos: 4 }, null, undefined];
const cursos: Curso[] = lista.filter(estaDefinido);

// ───── 7. esArrayDe<T> ─────
function esArrayDe<T>(valor: unknown, guard: (x: unknown) => x is T): valor is T[] {
  return Array.isArray(valor) && valor.every(guard);
}

// ───── 8. tienePropiedad<K> ─────
function tienePropiedad<K extends PropertyKey>(obj: unknown, clave: K): obj is Record<K, unknown> {
  return ((typeof obj === "object" && obj !== null) || typeof obj === "function") && clave in obj;
}

// esCurso del ejercicio 2, refactorizado
function esCursoV8(v: unknown): v is Curso {
  return (
    tienePropiedad(v, "codigo") && typeof v.codigo === "string" &&
    tienePropiedad(v, "nombre") && typeof v.nombre === "string" &&
    tienePropiedad(v, "creditos") && typeof v.creditos === "number"
  );
}

// ───── 9. Resultado<T> ─────
type Resultado<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function esResultado<T>(v: unknown, esData: (x: unknown) => x is T): v is Resultado<T> {
  if (!tienePropiedad(v, "ok")) return false;
  if (v.ok === true) return tienePropiedad(v, "data") && esData(v.data);
  if (v.ok === false) return tienePropiedad(v, "error") && typeof v.error === "string";
  return false;
}

// ───── 10. Reto final ─────
function parsear<T>(json: string, guard: (x: unknown) => x is T): T | null {
  try {
    const v: unknown = JSON.parse(json);
    return guard(v) ? v : null;
  } catch {
    return null;
  }
}

// Versión estricta: créditos enteros y positivos, sin propiedades extra
function esCurso(v: unknown): v is Curso {
  return (
    esCursoV8(v) &&
    v.codigo.trim() !== "" &&
    v.nombre.trim() !== "" &&
    Number.isInteger(v.creditos) && // rechaza 2.5 e Infinity (1e999)
    v.creditos > 0 &&               // rechaza -5
    Object.keys(v).every((k) => k === "codigo" || k === "nombre" || k === "creditos")
  );
}

const esCursos = (x: unknown): x is Curso[] => esArrayDe(x, esCurso);
const esRespuesta = (x: unknown): x is Resultado<Curso[]> => esResultado(x, esCursos);

// ───── Pruebas ─────
console.log(presentar({ nombre: "Ana", ciclo: 5, matricular: () => {} }));
console.log(calificar({ tema: "Genéricos" }));
console.log(infoIn({ nombre: "Luis" }), infoTipo({ tipo: "alumno", nombre: "Eva" }));
console.log(cursos);
console.log(parsear('{"ok":true,"data":[{"codigo":"A1","nombre":"TS","creditos":4}]}', esRespuesta));
console.log(parsear("{roto", esRespuesta)); // null

for (const extra of ['"creditos":-5', '"creditos":2.5', '"creditos":1e999', '"creditos":4,"esAdmin":true']) {
  const json = `{"codigo":"A1","nombre":"TS",${extra}}`;
  console.log(extra, "| básico:", parsear(json, esCursoV8) !== null, "| estricto:", parsear(json, esCurso) !== null);
}

// Casos que deben dar false, y uno válido
const invalidos: unknown[] = [null, [], {}, { codigo: "A1", nombre: "BD", creditos: "4" },
  { codigo: "A1", nombre: "BD", creditos: NaN }, { codigo: "A1", nombre: "BD", creditos: Infinity }];
console.log(invalidos.map(esCurso), esCurso({ codigo: "A1", nombre: "BD", creditos: 4 }));
```

## Qué se vio en esta sesión

- Custom type guards con `valor is Tipo`.
- Validación de datos `unknown`.
- Narrowing con el operador `in` y con uniones discriminadas.
- Exhaustividad con `never`.
- Guards genéricos: `estaDefinido<T>`, `esArrayDe<T>`, `tienePropiedad<K>` y `esResultado<T>`.
- Lectura segura de JSON con `parsear<T>`.
- Diferencia entre validar el tipo y validar el dato.

## Siguientes pasos: Sesión 4

Clases → POO → `public/private/protected` → `implements` → clases abstractas.
