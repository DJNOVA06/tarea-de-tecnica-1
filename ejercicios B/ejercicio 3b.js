/*
3. N compras de trajes
    -procesar el precio de N trajes y calcular el descuento de cada uno

entrada:
    compras=0; precio(leer)=0; des=0; desprecio(calcular); destotal(calcular);i = 1

proseso:
    PARA i HASTA compras HACER
        leer precio
        SI (precio > 2500) ENTONCES
            des = 0.15
        SINO 
            des = 0.08
        FIN SI
    desprecio = precio * des
    destotal = precio - desprecio

    salida:
    aun dentro del PARA:
        ESCRIBIR "precio del traje (i) con descuento del (des)% =$(destotal)"
*/
function ejercicio3(precio){

         if(precio > 2500){
            des=0.15
         }else{
            des=0.08
         }

        desprecio=precio*des
        destotal=precio - desprecio

        console.log("Precio del traje "+i+" (descuento "+des*100+"%) = $"+destotal.toFixed(2))
}

function veses3(compras){
    console.log("Se le agregara descuento dependiendo de su precio de cada traje")
    for(i=1; i <= compras; i++){
        let precio = parseFloat(prompt("¿Cual es el precio del traje "+ i+"?")).toFixed(2)
        ejercicio3(precio)
    }
}

veses3(2)