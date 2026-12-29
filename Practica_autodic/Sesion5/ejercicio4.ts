/* ============================================================
 * 4. Perfiles combinados
 * ============================================================ */
interface Persona {
  nombre: string;
  edad: number;
}

interface Cuenta {
  email: string;
  password: string;
}

type Usuario = Persona & Cuenta;

function resumen({ nombre, email }: Usuario): Pick<Usuario, "nombre" | "email"> {
  return { nombre, email };
}

{
  console.log("\n--- 4 ---");
  console.log(resumen({ nombre: "Rosa", edad: 28, email: "rosa@mail.com", password: "secreta" }));
}