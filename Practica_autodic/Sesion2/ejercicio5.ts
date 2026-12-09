let formatearCodigo = (valor : string | number) : string =>{
    if (typeof valor === "number") {
        return valor.toString().padStart(3, "0");
    }else{
        let valor_mayusculas : string = valor.toUpperCase();
        return valor_mayusculas;
    }

}

console.log(formatearCodigo(5));
console.log(formatearCodigo(42));
console.log(formatearCodigo("abc"));