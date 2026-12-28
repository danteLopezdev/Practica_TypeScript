interface Volador { volar(): string; }
interface Nadador { nadar(): string; }
interface Caminante { caminar(): string; }

class Pato implements Volador, Nadador, Caminante {
  volar() { return "El pato vuela"; }
  nadar() { return "El pato nada"; }
  caminar() { return "El pato camina"; }
}

class Pez implements Nadador {
  nadar() { return "El pez nada"; }
}

class Perro implements Nadador, Caminante {
  nadar() { return "El perro nada"; }
  caminar() { return "El perro camina"; }
}

function hacerVolar(animal: Volador): void {
  console.log(animal.volar());
}

console.log("--- 8 ---");
hacerVolar(new Pato());
console.log(new Pez().nadar(), "|", new Perro().caminar());
// @ts-expect-error: Perro no tiene volar(). (La función no se llama.)
const noCompila = () => hacerVolar(new Perro());