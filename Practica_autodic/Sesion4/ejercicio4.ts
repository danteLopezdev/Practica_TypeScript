interface Saludable {
  saludar(): string;
}

class Estudiante implements Saludable {
  constructor(private nombre: string) {}
  saludar(): string { return `¡Hola! Soy ${this.nombre}, estudiante.`; }
}

class Profesor implements Saludable {
  constructor(private nombre: string, private curso: string) {}
  saludar(): string { return `Buenos días, soy ${this.nombre} y enseño ${this.curso}.`; }
}

console.log("--- 4 ---");
const personas: Saludable[] = [new Estudiante("Ana"), new Profesor("Luis", "Programación")];
personas.forEach((p) => console.log(p.saludar()));