//1. Número positivo o negativo 
// Qué hacer: Leer un número y mostrar si es positivo o negativo.
// Bosquejo:
// 1. Leer un número.
// 2. Verificar si el número es mayor que 0 → positivo.
// 3. Si es igual a 0 → neutro.
// 4. Si es menor que 0 → negativo.
// 5. Mostrar el resultado.

numeroPositivoNegativo = function (numero) {
 
    if (numero>0) {
        console.log("El numero " +numero + " Es positivo")
    } else if(numero==0) {
        console.log("El numero " +numero + " Es neutro")
    }else {
        console.log("El numero " +numero + " Es negativo")
    }
}


//2- costo de lapices 
// Qué hacer: Leer cuántos lápices compra un cliente y calcular el costo. 
// Bosquejo:
// 1. Leer la cantidad de lápices.
// 2. Si compra >= 1000 → costo por lápiz = 0.85.
// 3. Si compra < 1000 → costo por lápiz = 0.90.
// 4. Calcular total = cantidad * costo por lápiz.
// 5. Mostrar el total.

calcularPrecio = function (valor) {
    let compra = valor
    let costo
    let total

    if (compra>=1000) {
        costo = 0.85
        total = costo *compra
        console.log("Total a pagar : " + total)


    } else {
        costo = 0.90
        total = costo * compra
       console.log("Total a pagar : " + total)
    }
}
//calcularPrecio(1200)


//3. Descuento en trajes 
//Qué hacer: Leer el precio de un traje y aplicar descuento.
// Bosquejo:
// 1. Leer el precio del traje.
// 2. Si precio >= 2500 → descuento = 15%.
// 3. Si precio < 2500 → descuento = 8%.
// 4. Calcular monto de descuento.
// 5. Precio final = precio - descuento.
// 6. Mostrar precio final.

descuentoTraje = function (valorPrecio) {
    let precio = valorPrecio
    let descuento
    let descontado
    let resultado 

    if (precio >= 2500) {
        descuento = 0.15
        descontado = descuento*precio
        resultado = precio - descontado
        console.log("El precio final es: " + "$ " +resultado)
    } else {
        descuento = 0.08
        descontado = descuento*precio
        resultado = precio - descontado
        return console.log("El precio final es: " + "$ " +resultado)
    }
} 
//descuentoTraje(2000)


//4. Costo de viaje por autobuses 
// Qué hacer: Leer tipo de autobús (A, B o C), distancia y cantidad de personas.
// Tipo A: $2.0/km/persona 
//Tipo B: $2.5/km/persona 
// Tipo C: $3.0/km/persona 
//Si hay menos de 20 personas, cobrar como si fueran 20.
// Bosquejo:
// 1. Leer tipo de autobús, distancia y número de personas.
// 2. Asignar costo por km según el tipo.
// 3. Si personas < 20, tomar 20 como mínimo.
// 4. Calcular costo total = costo * distancia * personas.
// 5. Calcular costo por persona = costo total / personas reales.
// 6. Mostrar ambos resultados.

costoViaje = function (tipo, distancia, personas) {
    let costo;
    let personasC = personas;
    let costoTotal;
    let costoPorPersona;

    if (tipo == "A") {
        costo = 2.0;
    } else if (tipo == "B") {
        costo = 2.5;
    } else if (tipo == "C") {
        costo = 3.0;
    } 

    if (personasC < 20) {
        personasC = 20;
    }
    
    costoTotal = personasC * distancia * costo;
    costoPorPersona = costoTotal / personas;

    console.log("Costo Total: " + costoTotal + " | Costo por persona: " + costoPorPersona);

    return { costoTotal, costoPorPersona };
}

//costoViaje("A",100,15)


//5.  Consultorio médico – costo de citas
// Qué hacer: Leer el número de la cita y calcular su costo y el acumulado.
// 1 a 3 → $200 
// 4 a 5 → $150 
// 6 a 8 → $100 
// 9 en adelante → $50
// Bosquejo:
// 1. Leer número de cita.
// 2. Determinar costo según rango.
// 3. Calcular acumulado sumando todos los precios de citas anteriores.
// 4. Mostrar costo actual y acumulado.

costoCitas = function (citas) {
    let costo
    let acumulado
    if (citas>=1 && citas<=3) {
        costo = 200
        acumulado = citas*costo

    }else if (citas>=4 && citas<=5 ) {
        costo = 150
        acumulado = (3*200)+ ((citas-3)*costo)

    }else if (citas>=6 && citas<=8 ) {
        costo = 100
        acumulado = (3*200)+ (2*150)+ ((citas-5)*costo) 

    }else {
        costo = 50
        acumulado = (3*200)+(2*150)+(3*100)+((citas-8)*costo)

    }
    console.log("costo cita:"+ " $ "+ costo +" --- acumulado "+ acumulado)
}

//costoCitas(5)


//6. fabrica el cometa- precio de venta
//calcular el costo de produccion y el precio de venta segun la clave(1-6)
// Mano de obra = 75% de MP = $750 
// Gastos de fabricación = 35% de MP = $350 
// Costo producción = $2100 
// Precio de venta = $3045
// Bosquejo:
// 1. Leer clave y materia prima.
// 2. Según clave, asignar % de mano de obra y % de gastos de fabricación.
// 3. Calcular costo de mano de obra y gastos.
// 4. Costo de producción = MP + mano de obra + gastos.
// 5. Precio de venta = costo de producción * 1.45.
// 6. Mostrar resultados detallados.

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

// ejercicio6(1000,3)


//7. Banco XYZ – aumento de crédito 
// Qué hacer: Leer tipo de tarjeta y calcular el nuevo límite de crédito. 
// Tipo 1 → 25% 
// Tipo 2 → 35% 
// Tipo 3 → 40% 
// Otro → 50%
// Bosquejo:
// 1. Leer tipo de tarjeta y valor de crédito actual.
// 2. Según tipo, asignar % de aumento.
// 3. Calcular aumento = valor * %.
// 4. Nuevo crédito = valor + aumento.
// 5. Mostrar resultado.

bancoXYZ = function (valor,tipo) {
    let porcentajeCredito
    let calculo 
    if (tipo==1) {
        porcentajeCredito = 0.25
    } else if (tipo==2) {
        porcentajeCredito = 0.35
    }else if (tipo==3) {
        porcentajeCredito = 0.4
    }else{ 
        porcentajeCredito = 0.5
    }
    porcentajeCredito = porcentajeCredito*valor
    calculo = valor + porcentajeCredito   
    console.log("Nuevo credito:"+ " $ " + calculo )
}

//bancoXYZ(1000,2)


//8. Paquetería internacional – costo de envío 
// Qué hacer: Calcular costo según peso y zona. 
// Restricción: peso ≤ 5 kg.
// Bosquejo:
// 1. Leer peso y zona de destino.
// 2. Verificar si peso ≤ 5, si no → anular envío.
// 3. Según zona asignar costo por kg.
// 4. Calcular precio = peso * costo.
// 5. Mostrar peso, destino y precio.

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

//ejercicio8(4,"america")


//9. Clasificación de edades 
// Qué hacer: Leer una edad y clasificar. 
// 1–3 → Infante 
// 4–13 → Niño 
// 14–17 → Adolescente 
// 18–35 → Joven 
// 36–64 → Adulto 
// 65+ → Adulto mayor
// Bosquejo:
// 1. Leer edad.
// 2. Verificar rango en el que se encuentra.
// 3. Mostrar clasificación según el rango.

rangoEdades = function (edad) {
    
    if (edad>=1 && edad<=3) {
        console.log("Infante")
    } else if (edad>=4 && edad<=13) {
        console.log("Niño")
    } else if (edad>=14 && edad<=17) {
        console.log("Adolescente")
    } else if (edad>=18 && edad<=35) {
        console.log("Joven")
    } else if (edad>=36 && edad<=64) {
        console.log("Adulto")
    }else {
        console.log("Adulto mayor")
    }
}

//rangoEdades(5)


//10. Número equivalente a días de la semana 
// Qué hacer: Leer un número y mostrar el día de la semana.
// Bosquejo:
// 1. Leer un número (1–7).
// 2. Según el número, mostrar el día correspondiente.
// 3. Si no está en el rango, mostrar error.

dias = function (dia) {
    switch (dia) {
        case 1:
            console.log("Lunes")
            break;
            case 2:
            console.log("Martes")
            break;
            case 3:
            console.log("Miercoles")
            break;
            case 4:
            console.log("Jueves")
            break;
            case 5:
            console.log("Viernes")
            break;
            case 6:
            console.log("Sabado")
            break;
            case 7:
            console.log("Domingo")
            break;
    
        default:
            break;
    }
}
//dias(5)
