function errorPassword (mensaje: string ) : never{
    throw new Error(mensaje);
};

let analizarPassword = (password:string) =>{
    if(password.length === 0){
        errorPassword("La contraseña no puede estar vacia");
    };
    let longitud : number = password.length;
    let tieneNumero : boolean = /\d/.test(password);
    let tieneMayuscula : boolean = /[A-Z]/.test(password);
    let tieneSimbolo : boolean = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);
    let nivel = 0;
    let nivelMensaje : string;

    if (longitud >= 8) nivel++;
    if(tieneNumero) nivel++;
    if(tieneMayuscula) nivel ++;
    if(tieneSimbolo) nivel++;

    if(nivel <= 2) nivelMensaje = "Debil";
    else if(nivel === 3) nivelMensaje = "Media";
    else nivelMensaje = "Fuerte";
    ;

    return {
        longitud,
        tieneNumero,
        tieneMayuscula,
        tieneSimbolo,
        nivel : nivelMensaje,
    };

};