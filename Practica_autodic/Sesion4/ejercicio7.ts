abstract class Figura {
  constructor(public readonly nombre: string) {}
  abstract area(): number;
  describir(): string {
    return `${this.nombre}: área ${this.area().toFixed(2)}`;
  }
}

class Circulo extends Figura {
  constructor(private radio: number) { super("Círculo"); }
  area(): number { return Math.PI * this.radio ** 2; }
}

class Rectangulo extends Figura {
  constructor(private base: number, private altura: number) { super("Rectángulo"); }
  area(): number { return this.base * this.altura; }
}

class Triangulo extends Figura {
  constructor(private base: number, private altura: number) { super("Triángulo"); }
  area(): number { return (this.base * this.altura) / 2; }
}

console.log("--- 7 ---");
const figuras: Figura[] = [new Circulo(3), new Rectangulo(4, 5), new Triangulo(6, 2)];
figuras.forEach((f) => console.log(f.describir()));
