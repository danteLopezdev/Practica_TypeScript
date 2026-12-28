interface Notificable { notificar(mensaje: string): void; }
interface Totalizable { total(): number; }

// Abstracta: nunca existe una "persona" sin rol, pero todas comparten datos
abstract class Persona implements Notificable {
  // public readonly: el id se puede consultar, no cambiar
  // protected: las subclases usan el nombre, el exterior no lo toca
  constructor(public readonly id: number, protected nombre: string) {}

  abstract rol(): string;

  notificar(mensaje: string): void {
    console.log(`${this.rol()} ${this.nombre}: ${mensaje}`);
  }
}

class Cliente extends Persona {
  rol() { return "Cliente"; }
}

class Repartidor extends Persona {
  private ocupado = false; // private: solo asignar/liberar pueden cambiarlo
  rol() { return "Repartidor"; }

  asignar(): void {
    if (this.ocupado) throw new Error("Repartidor ocupado");
    this.ocupado = true;
  }
  liberar(): void { this.ocupado = false; }
}

class Articulo {
  private stock: number; // private: evita stock negativo desde fuera

  constructor(public readonly nombre: string, public readonly precio: number, stock: number) {
    if (precio < 0 || !Number.isInteger(stock) || stock < 0) throw new RangeError("Datos inválidos");
    this.stock = stock;
  }

  reservar(cantidad: number): void {
    if (!Number.isInteger(cantidad) || cantidad <= 0) throw new RangeError("Cantidad inválida");
    if (cantidad > this.stock) throw new Error(`Sin stock de ${this.nombre}`);
    this.stock -= cantidad;
  }
}

type Estado = "creado" | "en camino" | "entregado";

class Pedido implements Totalizable {
  private estado: Estado = "creado"; // private: solo avanza en el orden correcto
  private lineas: { nombre: string; precio: number; cantidad: number }[] = [];
  private repartidor?: Repartidor;

  constructor(public readonly cliente: Cliente) {}

  agregar(articulo: Articulo, cantidad: number): void {
    this.exigir("creado");
    articulo.reservar(cantidad);
    // Se copia el precio: un cambio futuro no altera pedidos ya hechos
    this.lineas.push({ nombre: articulo.nombre, precio: articulo.precio, cantidad });
  }

  total(): number {
    return this.lineas.reduce((suma, l) => suma + l.precio * l.cantidad, 0);
  }

  despachar(repartidor: Repartidor): void {
    this.exigir("creado");
    if (this.lineas.length === 0) throw new Error("Pedido vacío");
    repartidor.asignar();
    this.repartidor = repartidor;
    this.estado = "en camino";
    this.cliente.notificar(`tu pedido va en camino (S/ ${this.total()})`);
  }

  entregar(): void {
    this.exigir("en camino");
    this.estado = "entregado";
    this.repartidor?.liberar();
    this.cliente.notificar("pedido entregado");
  }

  private exigir(esperado: Estado): void {
    if (this.estado !== esperado) throw new Error(`El pedido está "${this.estado}"`);
  }
}

console.log("--- 15 ---");
const pedido = new Pedido(new Cliente(1, "Rosa"));
pedido.agregar(new Articulo("Pizza", 35, 10), 2);
pedido.despachar(new Repartidor(2, "Pedro"));
pedido.entregar();
try { pedido.entregar(); } catch (e) { console.log((e as Error).message); }