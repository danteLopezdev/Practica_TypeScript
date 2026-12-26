
let analizarPassword = (password:string) =>{
    let longitud : number = password.trim().length;
    let tieneNumero : boolean = /^\d+$/.test(password);
    let tieneMayuscula : boolean = /[A-Z]/.test(password);
    let tieneSimbolo : boolean = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);
    let nivel = 0;
    let nivelMensaje : string;
    if (longitud >= 8){
        nivel +=1;
    };
    if(tieneNumero){
        nivel +=1;
    };
    if(tieneMayuscula){
        nivel +=1;
    };

    if(tieneSimbolo){
        nivel +=1;
    };

    if(nivel <= 2){
        nivelMensaje = "Debil";
    }else if(nivel == 3){
        nivelMensaje = "Media";
    }else{
        nivelMensaje = "Fuerte";
    };

    return {
        longitud,
        tieneNumero,
        tieneMayuscula,
        tieneSimbolo,
        nivel,
    };

};