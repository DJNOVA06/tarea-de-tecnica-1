/*
8. N paquetes en paqueteria
    -Calcular el costo de envio para N paquetes, validando que no exedan 5 kg

entrada:
    paquete(leer)=LISTA[entero]; zona(leer)=""; precio(calcular)=0; costo=0; i=0, peso(leer)=0

proceso:
    PARA i HASTA longitud(paquete) HACER
        ele = paquete[i]
        peso = ele[0]
        zona = ele[1]
        SI (peso <= 5) ENTONCES
            SI (zona = "america" o zona = "America") ENTONCES
                costo = 50
            SINO SI (zona = "europa" o zona = "Europa") ENTONCES
                costo = 60
            SINO SI (zona = "asia" o zona = "Asia") ENTONCES
                costo = 70
        SINO 
            escribir "el paquete exede del peso limite"
            return
        
        precio = peso * costo
salida:
    ESCRIBIR "peso = (peso)kg"
    ESCRIBIR "destino= (zona)"
    ESCRIBIR "costo de envio: $(precio)"
*/
function ejercicio8(peso,zona){
    if (peso <= 5) {
        console.log("si es valido su envio, calculando el precio de envio:")
        if (zona === "america" || zona === "America") {
            costo = 50
        }else if(zona === "europa" || zona === "Europa"){
            costo = 60
        }else if(zona === "asia" || zona === "Asia") {
            costo = 70
        }
                
    }else{
        console.log("El paquete exede del peso limite")
        console.log("Envio anulado")
        console.log("------------------------------------------------------")
        return
    }
    
    precio = peso * costo

    console.log ("peso = "+peso+"kg")
    console.log ("destino= "+zona)
    console.log ("costo de envio: $"+precio.toFixed(2))
    console.log("------------------------------------------------------")
}

function veses8(paquete){
    console.log("Verificando si es valido el envio (no exeda a 5kg)")
    for(i=0; i < paquete.length;i++){
        ele = paquete[i]
        peso = ele[0]
        zona = ele[1]
        ejercicio8(peso,zona)
    }

}
veses8([[4,"europa"],[7,"asia"],[2.4,"america"]])