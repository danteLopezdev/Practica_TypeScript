
type Permiso = "leer" | "editar" | "eliminar";

abstract class Cuenta {
  protected abstract readonly permisos: readonly Permiso[];
  constructor(public readonly nombre: string) {}

  puede(permiso: Permiso): boolean {
    return this.permisos.includes(permiso);
  }
}


class Invitado extends Cuenta {
  protected readonly permisos: readonly Permiso[] = ["leer"];
  constructor() { super("Invitado"); }
}

class Usuario extends Cuenta {
  protected readonly permisos: readonly Permiso[] = ["leer", "editar"];
  #clave: string;
  #intentos = 0;

  constructor(nombre: string, clave: string) {
    super(nombre);
    this.#clave = clave;
  }

  get bloqueado(): boolean { return this.#intentos >= 3; }

  iniciarSesion(clave: string): boolean {
    if (this.bloqueado) return false;
    if (clave !== this.#clave) {
      this.#intentos++;
      return false;
    }
    this.#intentos = 0; 
    return true;
  }

  desbloquear(admin: Admin, claveAdmin: string): boolean {
    if (!admin.iniciarSesion(claveAdmin)) return false;
    this.#intentos = 0;
    return true;
  }
}

class Admin extends Usuario {
  protected override readonly permisos: readonly Permiso[] = ["leer", "editar", "eliminar"];
}

console.log("--- 13 ---");
const user = new Usuario("luis", "abc123");
const admin = new Admin("root", "s3creta");
for (let i = 0; i < 3; i++) user.iniciarSesion("mala");
console.log(user.bloqueado, user.iniciarSesion("abc123")); // true false
user.desbloquear(admin, "s3creta");
console.log(user.iniciarSesion("abc123")); // true
console.log(new Invitado().puede("editar"), admin.puede("eliminar")); // false true