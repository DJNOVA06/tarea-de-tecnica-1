/*
2. N compras de lapices
    -leer la cantidad de lapices en N pedidos y calcular el costo total de cada caso

bosquejo
    entrada:
    pedido(leer); cantidad(leer); costo=0; precio(calcular); i = 0

    proceso:
    PARA i HASTA longitud(pedidos) HACER
        cantidad = [890,300,1200]
        SI (cantidad[i] >= 1000) ENTONCES
            costo = 0.85
        SINO
            costo = 0.90
        FIN SI
        precio = cantidad[i] * costo
    
    salida:
    aun dentro del PARA:
        ESCRIBIR "pedido = (cantidad[i]) lapices"
        ESCRIBIR "costo total = $(precio)"
*/
function ejercicio2(cantidad){

        if(cantidad>=1000){
            costo=0.85
        }else{
            costo = 0.90
        }
        precio=cantidad*costo
        console.log("Pedido = "+cantidad+" lapices")
        console.log("costo total = $"+precio.toFixed(2))
        console.log("-------------------------------------------------------------------")


}

function veses2(pedidos){
    console.log("Verificando cuanto costara cada pedido")
    for (i=0; i < pedidos.length;i++){
        cantidad = pedidos[i]
        ejercicio2(cantidad)
    }
}

veses2([890,300,1200])