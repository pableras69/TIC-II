const preguntas = [
    {
        pregunta: "¿De qué se encarga HTML?",
        opciones: ["Estructurar contenido web", "Diseñar páginas web", "Añadir interactividad a las páginas web"], correcta: 0
    },
    {
        pregunta: "¿Qué utilidad se le atribuye a CSS?",
        opciones: ["Desarrollo web", "Diseño visual", "Resolución de problemas"], correcta: 1
    },
    {
        pregunta: "¿Cuál es la función principal de JavaScript en el navegador?",
        opciones: [ "Definir los colores y tipografías", "Dar interactividad y dinamismo a la página", "Almacenar bases de datos en el servidor"], correcta: 1
    },
    {
        pregunta: "¿Qué etiqueta HTML se utiliza para enlazar un archivo CSS externo?",
        opciones: ["<script>", "<style>", "<link>"],correcta: 2
    },
    {
        pregunta: "¿Qué propiedad de CSS cambia el color del texto?",
        opciones: ["background-color", "font-color", "color"], correcta: 2
    }
];

let indiceActual = 0;
let puntuacion = 0;

const elProgreso = document.getElementById("progreso");
const elPuntos = document.getElementById("puntos-actuales");
const elBarra = document.getElementById("barra-progreso");
const elPregunta = document.getElementById("pregunta");
const elOpciones = document.getElementById("opciones");
const elFeedback = document.getElementById("feedback");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnReiniciar = document.getElementById("btn-reiniciar");

function mostrarPregunta() {
    const actual = preguntas[indiceActual];

    elProgreso.textContent = `Pregunta ${indiceActual + 1} de ${preguntas.length}`;
    elPuntos.textContent = `Puntos: ${puntuacion}`;
    elBarra.style.width = `${(indiceActual / preguntas.length) * 100}%`;

    elPregunta.textContent = actual.pregunta;
    elOpciones.innerHTML = "";
    elFeedback.className = "feedback oculto";
    btnSiguiente.classList.add("oculto");
    btnReiniciar.classList.add("oculto");

    actual.opciones.forEach((opcion, indice) => {
        const boton = document.createElement("button");
        boton.textContent = opcion;
        boton.className = "opcion-btn";
        boton.onclick = () => comprobarRespuesta(indice, boton);
        elOpciones.appendChild(boton);
    });
}

function comprobarRespuesta(indiceElegido, botonPulsado) {
    const actual = preguntas[indiceActual];
    const botones = elOpciones.querySelectorAll("button");

    // Desactiva todos los botones para evitar múltiples clics
    botones.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === actual.correcta) {
            btn.classList.add("correcta");
        }
    });

    if (indiceElegido === actual.correcta) {
        puntuacion++;
        elPuntos.textContent = `Puntos: ${puntuacion}`;
        elFeedback.textContent = "¡Correcto! Muy bien.";
        elFeedback.className = "feedback acierto";
    } else {
        botonPulsado.classList.add("incorrecta");
        elFeedback.textContent = `Incorrecto. La respuesta correcta es: "${actual.opciones[actual.correcta]}".`;
        elFeedback.className = "feedback error";
    }

    btnSiguiente.textContent =
        indiceActual + 1 < preguntas.length ? "Siguiente pregunta →" : "Ver resultado final";
    btnSiguiente.classList.remove("oculto");
}

function mostrarResultado() {
    elBarra.style.width = "100%";
    elProgreso.textContent = "Quiz completado";
    elPregunta.textContent = "¡Has terminado el cuestionario!";
    elOpciones.innerHTML = "";
    btnSiguiente.classList.add("oculto");

    elFeedback.textContent = `Puntuación final: ${puntuacion} de ${preguntas.length} aciertos.`;
    elFeedback.className = "feedback acierto";
    btnReiniciar.classList.remove("oculto");
}

btnSiguiente.onclick = () => {
    indiceActual++;
    if (indiceActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultado();
    }
};

btnReiniciar.onclick = () => {
    indiceActual = 0;
    puntuacion = 0;
    mostrarPregunta();
};

mostrarPregunta();