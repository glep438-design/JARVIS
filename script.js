const button = document.getElementById("startButton");
const status = document.getElementById("status");
const response = document.getElementById("response");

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

let active = false;
let listening = false;

function startListening() {
  if (!active || !recognition || listening) return;
  if (window.speechSynthesis.speaking) return;

  try {
    recognition.start();
    listening = true;
  } catch (error) {
    listening = false;
  }
}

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

  speech.onend = () => {
    if (active) {
      setTimeout(startListening, 700);
    }
  };

  window.speechSynthesis.speak(speech);
}

function reply(message) {
  response.textContent = message;
  speak(message);
}

button.addEventListener("click", () => {
  if (active) return;

  if (!recognition) {
    status.textContent = "RECONOCIMIENTO NO DISPONIBLE";
    return;
  }

  active = true;
  button.textContent = "JARVIS ACTIVO";
  status.textContent = "INICIANDO SISTEMA...";

  reply("A sus órdenes. Diga JARVIS cuando me necesite.");
});

if (recognition) {
  recognition.onstart = () => {
    listening = true;
    status.textContent = "EN ESPERA DE JARVIS...";
  };

  recognition.onresult = (event) => {
    const command =
      event.results[0][0].transcript.toLowerCase().trim();

    listening = false;
    response.textContent = "Tú: " + command;

    if (!command.includes("jarvis")) {
      return;
    }

    const question = command
      .replace(/jarvis/gi, "")
      .trim();

    if (question === "") {
      reply("Lo escucho, señor.");
    } else {
      processCommand(question);
    }
  };

  recognition.onerror = (event) => {
    listening = false;

    if (event.error === "not-allowed") {
      active = false;
      status.textContent = "PERMISO DE MICRÓFONO DENEGADO";
      button.textContent = "INICIAR JARVIS";
    }
  };

  recognition.onend = () => {
    listening = false;

    if (active && !window.speechSynthesis.speaking) {
      setTimeout(startListening, 700);
    }
  };
}

function processCommand(command) {
  if (command.includes("me pica el poto")) {
    reply("No tengo manos, señor, pero puedo sugerirle que se rasque.");
    return;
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
    active = false;
    reply("Hasta pronto. Quedo a su disposición.");
    button.textContent = "INICIAR JARVIS";
    status.textContent = "SISTEMA EN ESPERA";
  } else {
    reply("No tengo una respuesta para esa solicitud todavía.");
  }
}