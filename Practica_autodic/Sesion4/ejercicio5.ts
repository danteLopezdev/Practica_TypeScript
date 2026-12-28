class Empleado {
  constructor(public nombre: string, protected sueldoBase: number) {}
}

class Desarrollador extends Empleado {
  constructor(nombre: string, sueldoBase: number, private bono: number) {
    super(nombre, sueldoBase);
  }

  calcularSueldo(): number {
    return this.sueldoBase + this.bono; // permitido: es una subclase
  }
}

console.log("--- 5 ---");
const dev = new Desarrollador("Marta", 4000, 800);
console.log(dev.calcularSueldo()); // 4800