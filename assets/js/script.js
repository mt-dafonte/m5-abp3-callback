/* EJERCICIO 1
1. Vamos a crear una función callback en JavaScript.
Tenemos tres partes.
a. La llamada o invocación a la función principal: Para ello debes
utilizar como parámetro una llamada a la función callback.
b. Ejecución de la función principal: La función deberá ejecutar su
código, en nuestro caso lo primero que debe hacer la función es
darnos los 'Buenos días' y al final del código de esta función se debe
encontrar una llamada a la función callback.
c. En último lugar se ejecuta la función callback que en este caso nos
pregunta si queremos un café.
*/

function saludar(callback) {
    console.log("Buenos días");

    //Mostrar mensaje en pantalla
    const mensaje1 = document.getElementById("mensaje1");
    mensaje1.innerHTML = "Buenos días<br>"

    // Llamar al callback después de 2 segundos
    setTimeout(callback, 2000);
    // console.log("Después del callback");
}

function ofrecerCafe() {
    console.log("¿Quieres un café?");

    //Mostrar mensaje en pantalla
    const mensaje2 = document.getElementById("mensaje2");
    mensaje2.innerHTML += "¿Quieres un café?"

    // Agregar animación a mensaje2
    mensaje2.classList.add("animate__animated", "animate__fadeIn");
}


saludar(ofrecerCafe);

/* EJERCICIO 2
2. La función principal se llama operaciones y tiene cuatro parámetros, los
dos primeros son números (a y b) y los dos últimos son dos funciones
callback denominadas minora y potencias.
 Calculamos la variable diferencia restando a menos b.
 Calculamos la variable elevada usando como base a y como
potencia b.
 Invocamos la función de callback denominada minora usando
como parámetro la diferencia.
 Invocamos la función de callback denominada elevado usando
como parámetro el valor elevado.
Invocamos la función operaciones pasándole cuatro parámetros los dos
primeros son numéricos 5 y 3, y los dos últimos son las funciones callback
en forma de funciones anónimas.function operaciones(a,b,minora,potencias){
var diferencia=a-b;
var elevado=Math.pow(a,b);
minora(diferencia);//invocamos la 1ª función anónima
potencias(elevado);//invocamos la 2ª función anónima
}
operaciones(5,3,
function(diferencia){
console.log("La diferencia es: ",diferencia);
},
function(elevado){
console.log("Elevando se obtiene: ",elevado);
}
);
Basándose en el código anterior, modificarlo para que la primera frase que
se muestre en pantalla sea "La diferencia entre 5 y 3 es: 2", y la segunda
frase sea "Elevando 5 a potencia 3 se obtiene: 125". De forma que al
cambiar los números 5 y 3 por otros las expresiones que se imprimen en
pantalla se adapten a cada caso.
*/

function operaciones(a, b, minora, potencias) {
    var diferencia = a - b;
    var elevado = Math.pow(a, b);
    minora(a, b, diferencia);//invocamos la 1ª función anónima
    potencias(a, b, elevado);//invocamos la 2ª función anónima
}


setTimeout(() => {
    operaciones(5, 3,
        function (a, b, diferencia) {
            console.log(`La diferencia entre ${a} y ${b} es: ${diferencia}`);
        },
        function (a, b, elevado) {
            console.log(`Elevando ${a} a potencia ${b} se obtiene: ${elevado}`);
        }
    );
}, 5000);


document.getElementById("formCalculadora").addEventListener("submit", function (e) {
    e.preventDefault();


    const a = parseFloat(document.getElementById("numeroA").value);
    const b = parseFloat(document.getElementById("numeroB").value);
    const mensaje = document.getElementById("mensajeCalculadora");

    if (isNaN(a) || isNaN(b)) {
        alert("Por favor ingrersa dos números válidos");
        return;
    }

    operaciones(a, b,
        function (a, b, diferencia) {
            const textoMinora = `La diferencia entre ${a} y ${b} es: ${diferencia}<br>`;
            console.log(textoMinora);
            mensaje.innerHTML = `${textoMinora}`;
        },
        function (a, b, elevado) {
            const textoPotencia = `Elevando ${a} a potencia ${b} se obtiene: ${elevado}`;
            console.log(textoPotencia);
            mensaje.innerHTML += `${textoPotencia}`;
        }
    );
});


