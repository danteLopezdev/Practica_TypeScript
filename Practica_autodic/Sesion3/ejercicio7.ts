function esArrayDe<T>(valor: unknown, guard: (x: unknown) => x is T): valor is T[] {
  return Array.isArray(valor) && valor.every(guard);
}