interface Item {
    precio: number;
    cantidad : number
}

interface Pedido {
    cliente : string;
    items : Array<Item>
}

interface Factura {
    cliente : string;
    total : number;
    envioGratis : boolean
}

function calcularTotal (items: Array<Item>): number {
    return items.reduce((suma,b) => suma + b.precio * b.cantidad,0);
};

function procesarPedido(pedido: Pedido): Factura {
    let total = calcularTotal(pedido.items)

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