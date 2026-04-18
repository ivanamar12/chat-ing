const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");

// =======================================================
// ¡IMPORTANTE! REEMPLAZA ESTA URL CON LA QUE TE DÉ HUGGING FACE
// Ejemplo: "https://mi-usuario-mi-space.hf.space/chat"
// =======================================================
const BACKEND_URL = "https://ivanamar11-chatbot.hf.space/chat";

chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = userInput.value.trim();
    if (!text) return;

    // 1. Agregar mensaje del usuario a la UI
    appendMessage(text, "user-message");
    userInput.value = "";

    // 2. Mostrar animación de carga (3 puntitos...)
    const loadingId = appendLoading();

    try {
        // 3. Hacer la llamada POST al backend en Hugging Face
        const response = await fetch(BACKEND_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: text })
        });

        const data = await response.json();
        
        // 4. Quitar la animación de carga
        document.getElementById(loadingId).remove();

        if (response.ok && data.respuesta) {
            appendMessage(data.respuesta, "bot-message");
        } else {
            appendMessage("⚠️ Hubo un error en el backend: " + (data.error || "Desconocido"), "bot-message");
        }
    } catch (error) {
        // Se ejecuta si el servidor de Hugging Face está apagado o la URL está mal
        document.getElementById(loadingId).remove();
        appendMessage("🔌 Error de conexión. ¿Seguro que copiaste bien la URL de Hugging Face y tu navegador no bloqueó el CORS?", "bot-message");
        console.error(error);
    }
});

function appendMessage(text, className) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${className}`;
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function appendLoading() {
    const id = "loading-" + Date.now();
    const msgDiv = document.createElement("div");
    msgDiv.className = `message bot-message`;
    msgDiv.id = id;
    msgDiv.innerHTML = `
        <div class="loading">
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
        </div>
    `;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return id;
}
