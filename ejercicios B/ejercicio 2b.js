/*
2. N compras de lapices
    -leer la cantidad de lapices en N pedidos y calcular el costo total de cada caso

bosquejo
    entrada:
    pedido(leer); cantidad(leer); costo=0; precio(calcular); i = 1

    proceso:
    PARA i=1 HASTA pedidos HACER
        leer cantidad
        SI (cantidad >= 1000) ENTONCES
            costo = 0.85
        SINO
            costo = 0.90
        FIN SI
        precio = cantidad * costo
    
    salida:
    aun dentro del PARA:
        ESCRIBIR "pedido (i)= (cantidad) lapices"
        ESCRIBIR "costo total = $(precio)"
*/
function ejercicio2(cantidad){

        if(cantidad>=1000){
            costo=0.85
        }else{
            costo = 0.90
        }
        precio=cantidad*costo
        console.log("Pedido "+i+" = "+cantidad+" lapices")
        console.log("costo total = $"+precio.toFixed(2))
        console.log("-------------------------------------------------------------------")


}

function veses2(pedidos){
    console.log("Verificando cuanto costara cada pedido")
    for (i=1; i <= pedidos;i++){
        let cantidad = parseInt(prompt("¿Cuantos lapíces desea comprar en el pedido "+i+"?"))
        ejercicio2(cantidad)
    }
}

veses2(3)