abstract class Material {
  abstract readonly diasPrestamo: number;
  abstract readonly multaPorDia: number;

  constructor(public readonly codigo: string, public readonly titulo: string) {}

  calcularMulta(diasTranscurridos: number): number {
    return Math.max(0, diasTranscurridos - this.diasPrestamo) * this.multaPorDia;
  }
}

class Libro extends Material {
  readonly diasPrestamo = 14;
  readonly multaPorDia = 1;
}

class Revista extends Material {
  readonly diasPrestamo = 7;
  readonly multaPorDia = 0.5;
}

class Biblioteca {
  private materiales = new Map<string, Material>();
  private prestados = new Set<string>();

  agregar(m: Material): void {
    if (this.materiales.has(m.codigo)) throw new Error("Código repetido");
    this.materiales.set(m.codigo, m);
  }

  prestar(codigo: string): void {
    this.buscar(codigo);
    if (this.prestados.has(codigo)) throw new Error("Ya está prestado");
    this.prestados.add(codigo);
  }

  devolver(codigo: string, diasTranscurridos: number): number {
    const material = this.buscar(codigo);
    if (!this.prestados.delete(codigo)) throw new Error("No estaba prestado");
    return material.calcularMulta(diasTranscurridos);
  }

  disponibles(): Material[] {
    return [...this.materiales.values()].filter((m) => !this.prestados.has(m.codigo));
  }

  private buscar(codigo: string): Material {
    const m = this.materiales.get(codigo);
    if (!m) throw new Error(`No existe el código ${codigo}`);
    return m;
  }
}

console.log("--- 10 ---");
const biblio = new Biblioteca();
biblio.agregar(new Libro("L1", "Rayuela"));
biblio.agregar(new Revista("R1", "Ciencia Hoy"));
biblio.prestar("L1");
console.log(biblio.disponibles().map((m) => m.titulo)); // [ 'Ciencia Hoy' ]
console.log(`Multa: S/ ${biblio.devolver("L1", 17)}`); // 3