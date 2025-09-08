/*
9. N personas con clasificacion de edades
    -leer edades de N personas y mostrar su categoria

entrada:
    persona(leer)=0; edad(leer)=0; clas="";i=1

proceso:
    PARA i HASTA persona HACER
        leer edad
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
    ESCRIBIR "la persona (i) se clasifica como: (clas)"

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
        console.log("  la persona "+i+" se clasifica como: "+clas)
}

function veses9(persona){
    console.log("Verificando a cada uno su clasificacion por edad")
    for (i=1; i < persona; i++){
        let edad = parseInt(prompt("¿Que edad tiene la persona"+i+"?"))
        ejercicio9(edad)
    }
}
veses9(4)