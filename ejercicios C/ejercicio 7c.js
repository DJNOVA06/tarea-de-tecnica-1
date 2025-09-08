/*
7. N clientes del banco XYZ
    -leer datos de N clientes(tipo de tarjeta y credito actual) y mostrar su nuevo limite

entrada:
    cliente(leer)=LISTA[entero]; tipo(leer)=0; tipo(leer)=0; actual(leer)=0; cuento=0; ele=0
    des(calcular)=0; destotal(calcular)=0; i =0;

proceso:
    PARA i HASTA longitud(cliente) HACER
        ele = cliente[i]
        tipo = ele[0]
        actual= ele[1]

        SI (tipo = 1) ENTONCES
            cuento = 0.25
        SINO SI (tipo = 2) ENTONCES
            cuento = 0.35
        SINO SI (tipo = 3) ENTONCES
            cuento = 0.40
        SINO SI (tipo = "otro" o tipo > 3)
            cuento = 0.50
        FIN SI

        des = actual * cuento
        destotal = actual + des
    FIN PARA

salida:
    aun dentro del PARA:
    ESCRIBIR "tipo de la targeta: (tipo)"
    ESCRIBIR "credito actual: $(actual)"
    ESCRIBIR "Nuevo limite: $(destotal)"
*/
function ejercicio7(tipo,actual){

        if(tipo === 1){
            cuento = 0.25
        }else if (tipo === 2){
            cuento = 0.35
        }else if (tipo === 3){
            cuento = 0.40
        }else if (tipo === "otros" || tipo > 3) {
            cuento = 0.50
        }

        des = actual * cuento
        destotal = actual + des

        console.log("Tipo de la targeta: "+ tipo)
        console.log ("Credito actual: $"+actual.toFixed(2))
        console.log ("Nuevo limite: $"+destotal.toFixed(2))
        console.log("-------------------------------------------------------------------")

}

function veses7(cliente){
    console.log("verificando el tipo de tarjeta(1,2,3 o otros) y calcular el nuevo limite de credito")
    for(i=0; i < cliente.length; i++){
        ele = cliente[i]
        tipo = ele[0]
        actual= ele[1]
        ejercicio7(tipo,actual)
    }
}

veses7([[2,1000],[1,4500]])