/*
9. N personas con clasificacion de edades
    -leer edades de N personas y mostrar su categoria

entrada:
    persona(leer)=LISTA[entero]; edad(leer)=0; clas="";i=0

proceso:
    PARA i HASTA longitud(persona) HACER
        edad = persona[i]
        SI (edad>=1 y edad < 4) ENTONCES
            clas = "infante"
        SINO SI  (edad >= 4 && edad < 14) ENTONCES
            clas = "niño"
        SINO SI (edad >= 14 && edad < 18) ENTONCES
            clas = "adolecente"
        SINO SI (edad >= 18 && edad < 36) ENTONCES
            clas = "joven"
        SINO SI (edad >= 36 && edad < 65) ENTONCES
            clas = "adulto "
        SINO
            clas = "adulto mayor"
        FIN SI

salida:
    aun dentro del PARA:
    ESCRIBIR "la persona de (edad) = (clas)"

*/
function ejercicio9(edad){
        
        if ( edad >= 1 && edad < 4){
            clas="infante"
        }else if (edad >= 4 && edad < 14){
            clas="niño"
        }else if(edad >= 14 && edad < 18){
            clas = "adolecente"
        }else if(edad >= 18 && edad < 36){
            clas = "joven"
        }else if(edad >= 36 && edad < 65){
            clas = "adulto "
        }else{
            clas = "adulto mayor"
        }
        console.log("persona de "+edad+" = "+clas)
}

function veses9(persona){
    console.log("Verificando a cada uno su clasificacion por edad")
    for (i=0; i < persona.length; i++){
        ejercicio9(persona[i])
    }
}
veses9([4,7,20,18,45,70])