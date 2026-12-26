# TypeScript - Sesión 1.2: Práctica de fundamentos

> Cinco ejercicios de práctica sobre lo visto en la sesión 1: tipos básicos, inferencia, `unknown` con narrowing, `never`, funciones con parámetros opcionales/default/rest y objetos tipados. Incluye las soluciones finales y los errores que aparecieron en el camino.

---

## 1. Herramientas: cómo ejecutar y verificar

| Comando | Qué hace |
|---|---|
| `node archivo.ts` | Ejecuta el código. Node 24 borra los tipos (*type stripping*) pero **no los verifica**. |
| `npx tsc --noEmit archivo.ts` | Solo verifica tipos, no genera archivos. Si no imprime `error TS`, está limpio. |
| `npx tsc archivo.ts` | Verifica y además genera `archivo.js`. |
| `npx tsc --init` | Crea un `tsconfig.json` (conviene dejar `"strict": true`). |

- Los `npm notice` son avisos de versión de npm, no errores del código.
- Para practicar basta con **VS Code (subrayado rojo) + `node archivo.ts`**. `tsc` es una verificación extra y se vuelve imprescindible en proyectos reales (CI).
- `node archivo.ts` no soporta características de TS que generan código (como `enum`). Si falla por eso: `npx tsc archivo.ts && node archivo.js`.
- Con `tsc archivo.ts` (archivo suelto) TS ignora el `tsconfig.json`; sin archivo (`npx tsc --noEmit`) lo respeta y revisa toda la carpeta.

---

## 2. Ejercicios resueltos

### Ejercicio 1: Conversor de temperaturas

```typescript
type UnidadOrigen = "C" | "F" | "K";

function errorOrigen(mensaje: string): never {
    throw new Error(mensaje);
}

const convertirTemperatura = (valor: number, origen: UnidadOrigen): number => {
    if (origen === "F") return (valor - 32) * 5 / 9;
    if (origen === "K") return valor - 273.15;
    if (origen === "C") return valor;
    return errorOrigen("Unidad invalida");
};

console.log(convertirTemperatura(212, "F"));                   // 100
console.log(convertirTemperatura(300, "K"));                   // 26.850000000000023
console.log(convertirTemperatura(100, "X" as UnidadOrigen));   // lanza Error
```

**Puntos clave:**

- **`never` con `const` + arrow function no funciona para el análisis de flujo.** Con `const errorOrigen = (m: string): never => {...}`, TS no sabe que esa llamada termina el flujo y marca *"variable used before being assigned"*. Declarar con **`function`** lo soluciona.
- **Fórmula F → C:** `(f - 32) * 5 / 9`. Con solo `valor - 32` el resultado era incorrecto (212 °F daba 180).
- **`"X" as UnidadOrigen`:** como el parámetro está tipado con una unión, TS no deja pasar `"X"`. Para probar la validación en runtime hay que forzar el tipo con `as`. Ese `else` solo se alcanza desde JS puro o con un cast.
- **Ruido de punto flotante:** `300 - 273.15` da `26.850000000000023`. Se limpia con `Number(valor.toFixed(2))`.
- **Convención:** los tipos van en PascalCase (`UnidadOrigen`) y las variables en camelCase (`valorConvertido`).

---

### Ejercicio 2: Limpiador de datos (narrowing con `unknown`)

```typescript
const entradas: Array<unknown> = ["  Lima  ", 25, "", true, null, "Cusco", 3.5, undefined];

const limpiarEntrada = (dato: unknown): string => {
    if (typeof dato === "string") {
        const limpio = dato.trim();
        return limpio === "" ? "(vacío)" : limpio;
    }
    if (typeof dato === "number") return `Número: ${dato}`;
    if (typeof dato === "boolean") return `Booleano: ${dato ? "sí" : "no"}`;
    if (dato === null || dato === undefined) return "Sin dato";
    return "Otro tipo de dato";
};

entradas.forEach((dato) => console.log(limpiarEntrada(dato)));
```

**Puntos clave:**

- **`trim()` primero, comparar después.** Comprobar `dato.length >= 1` antes de recortar deja pasar `"   "` (solo espacios) como si tuviera contenido.
- **Devolver el valor limpio, no el original.** Si se devuelve `dato` en vez de `limpio`, los espacios laterales siguen ahí.
- **`typeof null === "object"`:** se evita comprobando `dato === null` de forma explícita, antes o fuera de cualquier rama que dependa de `"object"`.
- **`typeof x === "undefined"` vs `x === undefined`:** `typeof` devuelve un **string**. Escribir `typeof x === undefined` (sin comillas) compara un string con el valor `undefined` y **siempre es `false`**. Las dos formas correctas son `x === undefined` y `typeof x === "undefined"`.
- El `else` final queda solo para tipos realmente distintos (objetos, funciones, símbolos), no como descarte de un tipo esperado.

---

### Ejercicio 3: Carrito de compras (rest parameters + objetos tipados)

```typescript
interface Producto {
    nombre: string;
    precio: number;
    cantidad: number;
}

// Descuento obligatorio: el rest parameter debe ir al final y no se puede
// omitir un parámetro posicional anterior, así que un default no serviría.
const calcularCarrito = (descuento: number, ...productos: Producto[]) => {
    let subtotal = 0;
    let productoMasCaro = productos[0];

    for (const producto of productos) {
        subtotal += producto.precio * producto.cantidad;
        if (productoMasCaro.precio < producto.precio) {
            productoMasCaro = producto;
        }
    }

    const descuentoAplicado = subtotal * descuento / 100;

    return {
        subtotal,
        descuentoAplicado,
        total: subtotal - descuentoAplicado,
        productoMasCaro: productoMasCaro.nombre,
    };
};

console.log(calcularCarrito(10,
    { nombre: "Mouse", precio: 50, cantidad: 2 },
    { nombre: "Teclado", precio: 120, cantidad: 1 },
));
// { subtotal: 220, descuentoAplicado: 22, total: 198, productoMasCaro: 'Teclado' }
```

**Puntos clave:**

- **`return` seguido de salto de línea:** JS inserta un `;` automático y la función devuelve `undefined`. La llave `{` debe ir en la misma línea que `return`. Además, las propiedades de un objeto se separan con **comas**, no con `;`.
- **Acumular con `+=`, no `=`:** con `=` solo queda el último producto.
- **`<` y no `<=` en el bucle:** `<=` lee un índice de más (`undefined` → `NaN` o `TypeError`). Con `for...of` el problema desaparece.
- **Diseño del rest parameter:** un rest siempre va al final y no se puede saltar un parámetro posicional anterior. Por eso un `descuento = 0` por delante nunca se aprovecha. Alternativas: descuento obligatorio, o `calcularCarrito(productos, descuento = 0)` con un array.
- **Porcentaje vs fracción:** si el descuento es porcentaje (`10`), hay que dividir entre 100.
- **Devolver el nombre**, no el objeto completo, si eso pide el enunciado.
- **Caso límite:** con carrito vacío, `productos[0]` es `undefined`. Se cubre con una función `never` al inicio.
- Los tipos y los valores viven en espacios de nombres distintos en TS, así que `interface producto` y una variable `producto` no chocan técnicamente; aun así se usa `Producto` por convención.

---

### Ejercicio 4: Analizador de contraseñas

```typescript
function errorPassword(mensaje: string): never {
    throw new Error(mensaje);
}

const analizarPassword = (password: string) => {
    if (password.length === 0) {
        errorPassword("La contraseña no puede estar vacía");
    }

    const longitud = password.length;
    const tieneNumero = /\d/.test(password);
    const tieneMayuscula = /[A-Z]/.test(password);
    const tieneSimbolo = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);

    let criterios = 0;
    if (longitud >= 8) criterios++;
    if (tieneNumero) criterios++;
    if (tieneMayuscula) criterios++;
    if (tieneSimbolo) criterios++;

    let nivel: string;
    if (criterios <= 2) nivel = "Débil";
    else if (criterios === 3) nivel = "Media";
    else nivel = "Fuerte";

    return { longitud, tieneNumero, tieneMayuscula, tieneSimbolo, nivel };
};

console.log(analizarPassword("abc"));        // Débil
console.log(analizarPassword("Hola1234"));   // Media
console.log(analizarPassword("Hola1234!"));  // Fuerte
```

**Puntos clave:**

- **Regex `/\d/` vs `/^\d+$/`:** con los anclajes `^...$` solo da `true` si **toda** la cadena son dígitos. Para "contiene al menos uno" se usa `/\d/`.
- **No hacer `trim()` en una contraseña:** los espacios cuentan como caracteres.
- **Devolver el string del nivel**, no el contador numérico. Conviene nombrar el contador `criterios` y reservar `nivel` para el texto.
- **Retorno inferido:** sin anotar el retorno, TS infiere `{ longitud: number; tieneNumero: boolean; tieneMayuscula: boolean; tieneSimbolo: boolean; nivel: string }`. Se comprueba pasando el cursor sobre la función.
- **`nivel` sin valor inicial sí necesita anotación** (`let nivel: string`), porque TS no tiene de dónde inferirlo.
- Usar `===` en lugar de `==`.

---

### Ejercicio 5: Refactor de `any` a tipado estricto

```typescript
interface Item {
    precio: number;
    cantidad: number;
}

interface Pedido {
    cliente: string;
    items: Array<Item>;
}

interface Factura {
    cliente: string;
    total: number;
    envioGratis: boolean;
}

function calcularTotal(items: Array<Item>): number {
    return items.reduce((suma, i) => suma + i.precio * i.cantidad, 0);
}

function procesarPedido(pedido: Pedido): Factura {
    const total = calcularTotal(pedido.items);
    return {
        cliente: pedido.cliente,
        total,
        envioGratis: total > 100,
    };
}

const resultado = procesarPedido({
    cliente: "Dante",
    items: [
        { precio: 25, cantidad: 2 },
        { precio: 40, cantidad: 1 },
    ],
});
console.log(resultado.total); // 90
```

**Puntos clave:**

- **El bug escondido:** `i <= pedido.items.length` leía `items[length]` (`undefined`) y reventaba con `TypeError`. Debe ser `<`. Con `reduce` el bucle y su bug desaparecen.
- **Tipar entrada y salida con interfaces** reemplaza a los `any` y documenta la forma de los datos.
- **Función auxiliar reutilizable:** `calcularTotal` separa el cálculo del armado de la factura, igual que `calcularPromedio` en el ejercicio 5 de la sesión 1.
- `let total` pasa a `const` si no se reasigna, y `total: total` se abrevia a `total`.

---

## 3. Errores y detalles detectados en esta sesión

| Detalle | Explicación |
|---|---|
| `never` con `const` + arrow | TS no lo trata como fin de flujo; declarar con `function`. |
| `typeof x === undefined` | `typeof` devuelve string; comparar con `"undefined"` o usar `x === undefined`. |
| Validar longitud antes de `trim()` | `"   "` pasa el chequeo. Recortar primero y comparar después. |
| Devolver el valor original en vez del limpio | El `trim()` no sirve de nada si no se usa su resultado. |
| `<=` en bucles sobre arrays | Lee un índice de más. Usar `<`, `for...of` o `reduce`. |
| `=` en vez de `+=` al acumular | Sobrescribe en cada vuelta. |
| `return` + salto de línea | Inserción automática de `;`: la función devuelve `undefined`. |
| Regex con `^...$` para "contiene" | Solo coincide si toda la cadena cumple. |
| Descuento como porcentaje | Dividir entre 100 o documentar que es fracción. |
| Parámetro con default antes del rest | Nunca se puede omitir, así que el default no sirve. |
| `==` / `!=` | Preferir `===` / `!==`. |
| Anotar tipos obvios | Dejar que TS infiera las variables locales (excepto sin valor inicial). |
| Probar solo casos que funcionan | Probar entradas límite: vacío, solo espacios, `undefined`, un índice de más. |

---

## 4. Siguiente bloque

- `interface` vs `type` (ya usados en estos ejercicios sin profundizar).
- Uniones de tipos (`string | number`) y uniones literales (`"C" | "F" | "K"`).
- Narrowing con uniones y propiedades opcionales en objetos.
