abstract class CanalNotificacion {
  private registro: string[] = [];
  protected abstract readonly nombre: string;

  
  notificar(destino: string, mensaje: string): boolean {
    if (!mensaje.trim() || !this.destinoValido(destino)) {
      this.registrar(`RECHAZADO ${destino}`);
      return false;
    }
    this.enviar(destino, mensaje);
    this.registrar(`ENVIADO ${destino}`);
    return true;
  }

  historial(): readonly string[] { return [...this.registro]; }

  protected abstract destinoValido(destino: string): boolean;
  protected abstract enviar(destino: string, mensaje: string): void;

  private registrar(texto: string): void {
    this.registro.push(`[${this.nombre}] ${texto}`);
  }
}

class Correo extends CanalNotificacion {
  protected readonly nombre = "Correo";
  protected destinoValido(d: string) { return /^\S+@\S+\.\S+$/.test(d); }
  protected enviar(d: string, m: string) { console.log(`Correo a ${d}: ${m}`); }
}

class Sms extends CanalNotificacion {
  protected readonly nombre = "SMS";
  protected destinoValido(d: string) { return /^9\d{8}$/.test(d); }
  protected enviar(d: string, m: string) { console.log(`SMS a ${d}: ${m.slice(0, 160)}`); }
}

class Push extends CanalNotificacion {
  protected readonly nombre = "Push";
  protected destinoValido(d: string) { return d.startsWith("device-"); }
  protected enviar(d: string, m: string) { console.log(`Push a ${d}: ${m}`); }
}


class ServicioNotificaciones {
  enviar(canal: CanalNotificacion, destino: string, mensaje: string): boolean {
    return canal.notificar(destino, mensaje);
  }
}

console.log("--- 12 ---");
const servicio = new ServicioNotificaciones();
const correo = new Correo();
servicio.enviar(correo, "ana@mail.com", "Bienvenida");
servicio.enviar(correo, "correo-malo", "Hola");
servicio.enviar(new Sms(), "987654321", "Tu código es 4321");
servicio.enviar(new Push(), "device-77", "Tienes un mensaje");
console.log(correo.historial());