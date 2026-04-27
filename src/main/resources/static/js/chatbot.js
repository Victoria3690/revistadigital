// 1. Base de datos de conocimiento basada en tus artículos reales
const conocimientoBot = [
    { 
        titulo: "Clasificación De Especies Arbóreas (Chimayoy)",
        keywords: ['arbol', 'chimayoy', 'pino', 'bosque', 'hoja', 'especie', 'yolo'], 
        resp: "Este artículo usa Visión Artificial (YOLOv8) para identificar árboles con un 99% de precisión." 
    },
    { 
        titulo: "Selección Automática de Café",
        keywords: ['cafe', 'broca', 'grano', 'cosecha', 'maduro', 'plaga'], 
        resp: "Propone un sistema para separar granos de café maduros y detectar plagas automáticamente." 
    },
    { 
        titulo: "Reconocimiento Emocional en el Aula",
        keywords: ['emocion', 'cara', 'facial', 'clase', 'triste', 'feliz', 'alumno', 'aula'], 
        resp: "Usa redes neuronales para detectar si los estudiantes están motivados o aburridos en clase." 
    },
    { 
        titulo: "Neurociencia y Matemáticas para Niños",
        keywords: ['matematica', 'niño', 'juego', 'suma', 'resta', 'primaria', 'aprendizaje'], 
        resp: "Es una aplicación que usa juegos para que los niños pierdan el miedo a las matemáticas." 
    },
    { 
        titulo: "Temperatura con Sensores Infrarrojos",
        keywords: ['temperatura', 'sensor', 'fiebre', 'calor', 'robot', 'contacto'], 
        resp: "Mide la temperatura corporal sin contacto, ideal para sistemas de salud y robótica." 
    },
    { 
        titulo: "LMS para Semilleros de Investigación",
        keywords: ['lms', 'semillero', 'investigacion', 'plataforma', 'aunar', 'proyecto'], 
        resp: "Es un sistema web para organizar todos los proyectos y avances de los semilleros de la AUNAR." 
    }
];

// 2. Función para limpiar texto (quita tildes y pasa a minúsculas)
const normalizarTexto = (texto) => {
    return texto.toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");
}

// 3. Abrir y cerrar ventana de chat
function toggleChat() {
    const win = document.getElementById('chat-window');
    if (win.style.display === 'flex') {
        win.style.display = 'none';
    } else {
        win.style.display = 'flex';
    }
}

// 4. Lógica de respuesta al presionar Enter
document.getElementById('chat-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter' && this.value.trim() !== "") {
        const userText = this.value;
        const msgContainer = document.getElementById('chat-messages');
        
        // Mostrar mensaje del usuario
        msgContainer.innerHTML += `<div class="user-msg">${userText}</div>`;
        this.value = '';

        const inputLimpio = normalizarTexto(userText);
        let respuestaBot = "No encontré información exacta. Prueba con palabras como: <strong>café, árboles, emociones o matemáticas</strong>.";

        // Buscar en la base de datos de conocimiento
        for (let art of conocimientoBot) {
            if (art.keywords.some(k => inputLimpio.includes(normalizarTexto(k)))) {
                respuestaBot = `<strong>${art.titulo}</strong>: ${art.resp}`;
                break;
            }
        }

        // Auto-scroll inmediato para el mensaje del usuario
        msgContainer.scrollTop = msgContainer.scrollHeight;

        // Respuesta del bot con retraso para realismo
        setTimeout(() => {
            msgContainer.innerHTML += `<div class="bot-msg">${respuestaBot}</div>`;
            msgContainer.scrollTop = msgContainer.scrollHeight; 
        }, 600);
    }
});