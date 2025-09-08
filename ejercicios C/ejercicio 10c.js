/*
10. N numeros -> dias de la semana
    -leer N numeros y mostrar el dia correspondiente para cada uno.

entrada:
    dia(leer)=0; num(leer)=0; nom="", i=0

proceso:
    

    PARA i HASTA longitud(dia) HACER

        num = dia[i]

        MINETRAS (num > 7) HACER
            num = num - 7
        FIN MIENTRAS

        SI (num === 1) entonces
            nom = "Lunes"
        SINO SI (num === 2) entonces
            nom = "Martes"
        SINO SI (num === 3) entonces
            nom = "Miercoles"
        SINO SI (num === 4) entonces
            nom = "Jueves"
        SINO SI (num === 5) entonces
            nom = "Viernes"
        SINO SI (num === 6) entonces
            nom = "Sabado"
        SINO SI (num === 7) entonces
            nom = "Domingo"
        FIN SI
    FIN PARA

salida:
    aun dentro del PARA:
    ESCRIBIR "el numero (num) es el dia (nom)"
*/
function ejercicio10(num){
       
        while(num > 7){
            num=num-7
        }

        if(num === 1){
            nom = "Lunes"
        }else if (num === 2){
            nom = "Martes"
        }else if (num ===3){
            nom = "Miercoles"
        }else if (num === 4){
            nom = "Jueves"
        }else if (num === 5){
            nom = "Viernes"
        }else if (num === 6){
            nom = "Sabado"
        }else if (num === 7){
            nom = "Domingo"
        }
        console.log("El numero "+num+" es el dia "+nom)
}

function veses10(dia){
    console.log("Verificando los numeros y mostrar los dias de la semana correspondientes")
    for(i=0; i < dia.length; i++){
        ejercicio10(dia[i])
    }
}
veses10([2,5,4,7,10])
