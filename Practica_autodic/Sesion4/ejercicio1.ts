export {};

// ───────── 1. Clase Personaje ─────────
class Personaje {
  constructor(public nombre: string, public nivelPoder: number) {}

  presentarse(): string {
    return `Soy ${this.nombre} y mi nivel de poder es ${this.nivelPoder}`;
  }
}

console.log("--- 1 ---");
console.log(new Personaje("Goku", 9000).presentarse());
console.log(new Personaje("Vegeta", 8500).presentarse());