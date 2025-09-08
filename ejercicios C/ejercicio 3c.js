/*
3. N compras de trajes
    -procesar el precio de N trajes y calcular el descuento de cada uno

entrada:
    compras(leer)=LISTA[entero]; precio(leer)=0; des=0; desprecio(calcular); destotal(calcular);i = 0

proseso:
    PARA i HASTA longitud(compras) HACER
        precio = [3000,450,2050]
        SI (precio[i] > 2500) ENTONCES
            des = 0.15
        SINO 
            des = 0.08
        FIN SI
    desprecio = precio[i] * des
    destotal = precio[i] - desprecio

    salida:
    aun dentro del PARA:
        ESCRIBIR "precio del traje con descuento del (des)% =$(destotal)"
*/
function ejercicio3(precio){

         if(precio > 2500){
            des=0.15
         }else{
            des=0.08
         }

        desprecio=precio*des
        destotal=precio - desprecio

        console.log("Precio del traje (descuento "+des*100+"%) = $"+destotal.toFixed(2))
}

function veses3(compras){
    console.log("Se le agregara descuento dependiendo de su precio de cada traje")
    for(i=0; i < compras.length; i++){
        precio = compras[i]
        ejercicio3(precio)
    }
}

veses3([3000,450,2056])