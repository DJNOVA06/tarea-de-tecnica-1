/*
1. clasificacion de numeros en un arreglo
    que hacer: dado un arreglo con N numeros, mostrar para cada uno si es positivo, negativo o neutro

bosquejo
   entrada: 
   numero(leer)=LISTA[entero]; i=0

   proceso:
    PARA i HASTA longitud(veses) HACER
        numero = [2,3,6,-4,-5,0]
        SI (numero[i] > 0) ENTONCES
            ESCRIBIR "el numero (numero[i]) es positivo"
        SINO SI (numero[i] < 0) ENTONCES
            ESCRIBIR "el numero (numero[i]) es negativo"
        SINO
            ESCRIBIR "el numero (numero[i]) es neutro"
        FIN SI
    FIN PARA

    salida:
        presenta pantalla uno de las opciones

*/


function ejercicio1(numero){
        if(numero>0){
            console.log("el numero "+numero+" es positivo")
        }else if(numero<0){
            console.log("el numero "+numero+" es negativo")
        }else if(numero===0){
            console.log("el numero "+numero+ " es neutro")
        }
}
function veses1(numero){
 console.log("Verificando si los numeros seran positivos, negativos o neutrales")
    for(i=0; i < numero.length; i++){
        ejercicio1(numero[i])
    }

}

veses1([2,3,6,-4,-5,0])