/*
4. N viajes en autobus
    -calcular el costo de N viajes, pidiendo datos de cada viaje.

entrada:
    viajes(leer)=LISTA[entero]; tipo(leer)=""; km(leer)=0; cantidad(leer)=0; costo=0;can=0;
    costotal(calcular)=0; costope(calcular)=0;i=0

proseso:
    PARA i HASTA longitud(viajes) HACER
        leer tipo
        leer km
        leer cantidad

        SI (tipo = "A" o tipo = "a") ENTONCES
            costo = 2.0
        SINO SI (tipo = "B" o tipo = "b") ENTONCES
            costo = 2.5
        SINO SI (tipo = "C" o tipo = "c")ENTONCES
            costo = 3.0
        SINO
            advertir "ingrese bien el tipo indicado..."
        FIN SI

        SI (cantidad < 20) ENTONCES
            can = 20
        SINO
            can = cantidad
        FIN SI

        costototal = km * can * costo
        costope = costototal / cantidad
    FIN PARA

    salida:
    aun dentro del PARA:
        ESCRIBIR "Costo total del autobus (i) =$(costototal)"
        Escribir "Costo por persona =$(costope)"
*/
function ejercicio4(tipo,km,cantidad){

        if (tipo === "A" || tipo === "a"){
            costo = 2.0
        }else if (tipo === "B" || tipo === "b" ){
            costo = 2.5
        }else if (tipo === "C" || tipo === "c"){
            costo = 3.0
        }else{
            alert ("Ingrese bien el tipo indicado por favor...")
            return
        }

        if (cantidad < 20){
            can = 20
        }else{
            can = cantidad
        }

        costototal = km * can * costo
        costope = costototal/cantidad

        console.log("   Costo total = $"+costototal.toFixed(2)+" -- Costo por persona= $"+costope.toFixed(2))
}

function veses4(viajes){
    console.log("Indique el tipo de autobus (A,B o C), los km y cantidad de personas, al final sacar un costo total y por persona")
    for (i=0; i < viajes.length; i++){
        ele=viajes[i]
        tipo = ele[0]
        km = ele[1]
        cantidad = ele[2]
        ejercicio4(tipo,km,cantidad)
    }
}

veses4([["A",100,15],["c",250,12],["b",403,23]])