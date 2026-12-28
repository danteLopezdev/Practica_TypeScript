export {};

abstract class Combatiente {
  #vida: number;

  constructor(
    public readonly nombre: string,
    public readonly casa: string,
    private readonly vidaMaxima: number,
  ) {
    this.#vida = vidaMaxima;
  }

  get vida(): number { return this.#vida; }
  get vivo(): boolean { return this.#vida > 0; }

  // Únicas dos puertas para cambiar la vida
  recibirDanio(puntos: number): void {
    this.validar(puntos);
    this.#vida = Math.max(0, this.#vida - puntos);
  }

  recibirCuracion(puntos: number): void {
    this.validar(puntos);
    if (!this.vivo) throw new Error(`${this.nombre} ha muerto y no puede curarse`);
    this.#vida = Math.min(this.vidaMaxima, this.#vida + puntos);
  }

  protected exigirVivo(): void {
    if (!this.vivo) throw new Error(`${this.nombre} ya no puede actuar`);
  }

  private validar(puntos: number): void {
    if (!Number.isFinite(puntos) || puntos <= 0) throw new RangeError("Puntos inválidos");
  }
}

interface Atacante { atacar(objetivo: Combatiente): void; }
interface Sanador { curar(objetivo: Combatiente): void; }
interface JineteDragon { montarDragon(): void; }

class Guerrero extends Combatiente implements Atacante {
  atacar(objetivo: Combatiente): void {
    this.exigirVivo();
    objetivo.recibirDanio(30);
  }
}

class Maestre extends Combatiente implements Sanador {
  curar(objetivo: Combatiente): void {
    this.exigirVivo();
    objetivo.recibirCuracion(20);
  }
}

class Targaryen extends Combatiente implements Atacante, JineteDragon {
  private montado = false;
  constructor(nombre: string) { super(nombre, "Targaryen", 90); }

  montarDragon(): void {
    this.exigirVivo();
    this.montado = true;
  }

  atacar(objetivo: Combatiente): void {
    this.exigirVivo();
    objetivo.recibirDanio(this.montado ? 50 : 20);
  }
}

console.log("--- 11 ---");
const jon = new Guerrero("Jon", "Stark", 100);
const sam = new Maestre("Sam", "Tarly", 70);
const dany = new Targaryen("Daenerys");
dany.montarDragon();
dany.atacar(jon);
sam.curar(jon);
jon.atacar(dany);
for (const c of [jon, sam, dany]) console.log(`${c.nombre} (${c.casa}): ${c.vida}`);