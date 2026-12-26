interface producto { 
    nombre: string;
    precio: number; 
    cantidad: number 
}



const calcularCarrito = (descuento : number, ...productos: Array<producto>) => {
    let subtotal : number = 0;
    let productoMasCaro : producto = productos[0];

    for (const producto of productos){
        subtotal += producto.precio * producto.cantidad;
        if(productoMasCaro.precio < producto.precio ) {
            productoMasCaro = producto;
        };
    }

    let descuentoAplicado : number = subtotal * descuento / 100;

    let total = subtotal - descuentoAplicado;

    return {
        subtotal,
        descuentoAplicado,
        total,
        productoMasCaro : productoMasCaro.nombre
    };

};