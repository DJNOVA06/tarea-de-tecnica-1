/* 
1. Nnumeros poritivos o negativos 
   -leer N numeros y mostrar para cada uno si es positivo o negativo

bosquejo
   entrada: 
   veses(leer); numero (leer)

   proceso:
    PARA i=1 HASTA veses HACER
        leer numero
        SI (numero > 0) ENTONCES
            ESCRIBIR "el numero (numero) es positivo"
        SINO SI (numero < 0) ENTONCES
            ESCRIBIR "el numero (numero) es negativo"
        SINO
            ESCRIBIR "el numero (numero) es neutro"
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
function veses1(veses){
 console.log("Verificando si los numeros seran positivos, negativos o neutrales")
    for(i=1; i <= veses; i++){
        let numero = parseInt(prompt("Ingrese el numero "+i))
        ejercicio1(numero)
    }

}

veses1(5)