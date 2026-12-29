/* ============================================================
 * 5. Figuras
 * ============================================================ */
type Figura =
  | { tipo: "circulo"; radio: number }
  | { tipo: "rectangulo"; ancho: number; alto: number }
  | { tipo: "triangulo"; base: number; altura: number };

function assertNever(x: never): never {
  throw new Error(`Caso no contemplado: ${JSON.stringify(x)}`);
}

function area(figura: Figura): number {
  switch (figura.tipo) {
    case "circulo":
      return Math.PI * figura.radio ** 2;
    case "rectangulo":
      return figura.ancho * figura.alto;
    case "triangulo":
      return (figura.base * figura.altura) / 2;
    default:
      return assertNever(figura); // falla al compilar si falta un caso
  }
}

// Sirve para cualquier unión discriminada por "tipo" (se reutiliza en el 10)
function esTipo<T extends { tipo: string }, K extends T["tipo"]>(tipo: K) {
  return (x: T): x is Extract<T, { tipo: K }> => x.tipo === tipo;
}

{
  console.log("\n--- 5 ---");
  const figuras: Figura[] = [
    { tipo: "circulo", radio: 2 },
    { tipo: "rectangulo", ancho: 3, alto: 4 },
    { tipo: "triangulo", base: 6, altura: 2 },
  ];
  console.log(figuras.map((f) => `${f.tipo}: ${area(f).toFixed(2)}`));
  const circulos = figuras.filter(esTipo<Figura, "circulo">("circulo"));
  console.log(circulos.map((c) => c.radio)); // "radio" existe gracias al guard
}