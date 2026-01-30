// Компьютердің сөйлеуі
function aiSpeak() {
  const text = "Н дыбысы. Нан. Нота. Нұр.";
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "kk-KZ";
  speech.rate = 0.9;
  speechSynthesis.speak(speech);
}

// Пайдаланушының даусын тыңдау
function aiListen() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Бұл браузер дауысты танымайды 😢");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "kk-KZ";

  recognition.onresult = function (event) {
    const result = event.results[0][0].transcript;
    document.getElementById("answer").innerText =
      "Сен айттың: " + result;
  };

  recognition.start();
}
