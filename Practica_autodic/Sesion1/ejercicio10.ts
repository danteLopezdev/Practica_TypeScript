interface item{
    precio: number,
    cantidad : number
};

interface Pedido {
    cliente : string,
    items : Array<item>
};

interface factura {
    cliente : string,
    total : number,
    envioGratis : boolean
};

function procesarPedido(pedido: Pedido): factura {
    let total = 0;
    for (let i = 0; i < pedido.items.length; i++) {
        total += pedido.items[i].precio * pedido.items[i].cantidad;
    }
    return {
        cliente: pedido.cliente,
        total: total,
        envioGratis: total > 100
    };
}

const resultado = procesarPedido({
    cliente: "Dante",
    items: [
        { precio: 25, cantidad: 2 },
        { precio: 40, cantidad: 1 }
    ]
});
console.log(resultado.total);