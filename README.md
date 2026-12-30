# Ejercicios de TypeScript

65 ejercicios con los que practiqué los fundamentos de TypeScript antes de aplicarlo en un proyecto web.

## Temas practicados

| Sesión | Tema | Contenido |
|---|---|---|
| 1 | Fundamentos | Funciones tipadas, `interface`, `type` |
| 2 | Tipos avanzados | Uniones, intersecciones, discriminated unions, `unknown`, `never` |
| 3 | Genéricos | Genéricos, `keyof`, utility types |
| 4 | Programación orientada a objetos | Clases, modificadores de acceso, `implements`, clases abstractas |

## Cómo ejecutar un ejercicio

Se necesita [Node.js](https://nodejs.org/). Reemplaza `ruta/del/ejercicio.ts` por el archivo que quieras probar:

```bash
npx tsx ruta/del/ejercicio.ts
```

`tsx` ejecuta el código, pero no revisa los tipos. Para revisarlos:

```bash
npx -p typescript tsc --noEmit --strict ruta/del/ejercicio.ts
```

## Siguiente paso

Seguir aprendiendo mientras construyo una web de gastos personales:

- [ ] Módulos, `import`/`export` y `tsconfig.json`
- [ ] DOM, `fetch` y APIs
- [ ] TypeScript con React

## Autor

**Dante**, estudiante de Ingeniería de Software en la Universidad Científica del Sur (Lima, Perú).
