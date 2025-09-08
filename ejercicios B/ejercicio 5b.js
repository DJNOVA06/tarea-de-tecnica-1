/*
5. N pacientes en consultorio
    -procesar el costo de la cita y acumulado para N pacientes, segun el numero de cita de cada uno

entrada: 
    cita=0; acumulado=0; costo=0; i=1; pacientes(leer)=0

proseso:
    PARA i HASTA paciente HACER
    SI ( cita >= 1 && cita <= 3) ENTONCES
        costo = 200
        acumulada = cita * costo
    INO SI ( cita >= 4 && cita <= 5 ) ENTONCES
        costo = 150
        acumulada = ( 3 * 200 ) + (( cita-3 ) * costo )
    INO SI ( cita >= 6 && cita <=8 ) ENTONCES
        costo = 100
        acumulada = ( 3 * 200 ) + ( 2 * 150 ) + ((cita-5) * costo )
    SINO
        costo = 50
        acumulada = ( 3 * 200 ) + ( 2 * 150) + ( 3 * 100 ) + ( ( cita - 8 ) * costo )
    FIN PARA
salida:
    ESCRIBIR "Costo de cita (cita): $(costo)"
    ESCRIBIR "acumulado: $(acumulado)"
*/
function ejercicio5(cita){

    if(cita>=1 && cita<=3){
        costo=200
        acumulada= cita*costo
    }else if (cita>=4 && cita<=5){
        costo=150
        acumulada=(3*200)+((cita-3)*costo)
    }else if(cita>=6 && cita<=8){
        costo=100
        acumulada=(3*200)+(2*150)+((cita-5)*costo)
    }else{
        costo = 50
        acumulada=(3*200)+(2*150)+(3*100)+((cita-8)*costo)
    }

    console.log("Costo de cita "+cita+": $"+costo)
    console.log("Acumulado: $"+acumulada)
    console.log("------------------------------------------------------------------")
}

function veses5(pacientes){
    console.log("Verificando cual seria el costo de cita para cada pasiente y su acumulado")
    for (i=1; i <= pacientes; i++){
        let cita = parseInt(prompt("Ingrese la cita del paciente "+i))
        ejercicio5(cita)
    }
}

veses5(3)