
const button = document.getElementById("startButton");
const status = document.getElementById("status");
const response = document.getElementById("response");
const core = document.querySelector(".circle");
const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

const recognition = SpeechRecognition
  ? new SpeechRecognition()
  : null;

if (recognition) {
  recognition.lang = "es-CL";
  recognition.continuous = false;
  recognition.interimResults = false;
}

let listening = false;

function speak(message) {
  if (!("speechSynthesis" in window)) {
    response.textContent = "La voz no está disponible.";
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(message);
  speech.lang = "es-CL";
  speech.rate = 0.95;
  speech.pitch = 0.9;

  window.speechSynthesis.speak(speech);
}

function reply(message) {
  response.textContent = message;
  speak(message);
}

button.addEventListener("click", () => {
  if (listening) return;

  reply("A sus órdenes. ¿En qué puedo ayudarle?");

  if (!recognition) {
    status.textContent = "RECONOCIMIENTO NO DISPONIBLE";
    return;
  }

  listening = true;
  status.textContent = "INICIANDO SISTEMA...";
  button.textContent = "ESCUCHANDO...";

  setTimeout(() => {
    try {
      recognition.start();
    } catch (error) {
      listening = false;
      status.textContent = "SISTEMA EN ESPERA";
      button.textContent = "INICIAR JARVIS";
    }
  }, 1800);
});

if (recognition) {
  recognition.onstart = () => {
    status.textContent = "ESCUCHANDO...";
  };

  recognition.onresult = (event) => {
    const command =
      event.results[0][0].transcript.toLowerCase();

    response.textContent = "Tú: " + command;
    processCommand(command);
  };

  recognition.onerror = () => {
    status.textContent = "ERROR DE RECONOCIMIENTO";
  };

  recognition.onend = () => {
    listening = false;
    status.textContent = "SISTEMA EN ESPERA";
    button.textContent = "INICIAR JARVIS";
  };
}

function processCommand(command) {
  if (command.includes("me pica el poto")) {
  reply("No tengo manos, señor, pero puedo sugerirle que se rasque.");
  }
  if (command.includes("hola")) {
    reply("Buenos días. ¿Cómo puedo ayudarle?");
  } else if (command.includes("cómo estás")) {
    reply("Todos mis sistemas funcionan correctamente.");
  } else if (command.includes("tu nombre")) {
    reply("Mi nombre es JARVIS. Su asistente personal.");
  } else if (command.includes("hora")) {
    const time = new Date().toLocaleTimeString("es-CL", {
      hour: "2-digit",
      minute: "2-digit"
    });

    reply("Actualmente son las " + time);
  } else if (command.includes("adiós")) {
    reply("Hasta pronto. Quedo a su disposición.");
  } else {
    reply("No tengo una respuesta para esa solicitud todavía.");
  }
}
