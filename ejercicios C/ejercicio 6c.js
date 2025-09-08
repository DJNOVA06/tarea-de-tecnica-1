/*
6. N articulos de la fabrica El Cometa
    -procesar N articulos y calcular precio de venta para cada uno
entrada:
    MP(leer)=0; clave(leer)=0; MObra = 0, GFa=0, ventas(leer)=0
    CPro(calcular)=0; PVen(calcular)=0; i=0

proceso:
    PARA i HASTA longitud(ventas) HACER
        ele = venta[i]
        MP = ele[0]
        clave = ele[1]

        SI (clave=1) ENTONCES
            MObra = 0.50
            GFa = 0.20
        SINO SI (clave = 2)ENTONCES
            MObra = 0.60
            GFa = 0.25
        SINO SI (clave = 3)ENTONCES
            MObra = 0.75
            GFa = 0.35
        SINO SI (clave = 4)ENTONCES
            MObra = 0.80
            GFa = 0.40
        SINO SI (clave = 5)ENTONCES
            MObra = 0.85
            GFa = 0.50
        SINO SI (clave = 6)ENTONCES
            MObra = 0.90
            GFa = 0.60
        SINO
            ADVERTENCIA "Igrese bien los datos (1 al 6)"
        FIN SI

        costo1 = MP * MObra
        costo2 = MP * GFa

        CPro = MP + costo1 + costo2
        PVen = CPro * 1.45

salida
    ESCRIBIR "mano de obra = (MObra*100) de MP = $(costo1)"
    ESCRIBIR "gastos de fabricacion = (GFa*100) de MP = $(costo2)"
    ESCRIBIR "costo produccion = $(CPro)"
    ESCRIBIR "precio de venta = $(PVen)"

*/

function ejercicio6(MP,clave){
    if(clave ===1) {
        MObra = 0.50
        GFa = 0.20
    }else if (clave === 2){
        MObra = 0.60
        GFa = 0.25
    }else if(clave === 3){
        MObra = 0.75
        GFa = 0.35
    }else if(clave === 4){
        MObra = 0.80
        GFa = 0.40
    }else if(clave === 5){
        MObra = 0.85
        GFa = 0.50
    }else if(clave === 6){
        MObra = 0.90
        GFa = 0.60
    }else{
        alert("Igrese bien los datos (1 al 6)")
        return
    }
    
    costo1 = MP * MObra
    costo2 = MP * GFa

    CPro = MP + costo1 + costo2
    PVen = CPro * 1.45

    console.log("mano de obra = "+MObra*100+"% de MP = $"+costo1.toFixed(2))
    console.log("gastos de fabricacion = "+GFa*100+"% de MP = $"+costo2.toFixed(2))
    console.log("costo produccion = $"+CPro.toFixed(2))
    console.log("precio de venta = $"+PVen.toFixed(2))
    console.log("----------------------------------------------------------------------")
}

function veses6(ventas){
    console.log("calculando la el precio de venta t el costo del producto dependiendo de la clave que ingrese, con un margen del 45%")
    for(i=0; i<ventas.length; i++){
        ele = ventas[i]
        MP = ele[0]
        clave = ele[1]
        ejercicio6(MP,clave)
    }
}
veses6([[1000,3],[2300,5]])