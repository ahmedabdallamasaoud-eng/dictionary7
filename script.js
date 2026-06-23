window.onload = () => {
  setTimeout(() => {
    document.getElementById("splash")?.remove();
  }, 3000);
};

/* 🔊 Read with highlight */
async function readWithHighlight(speed) {

  speechSynthesis.cancel();

  const sentences = document.querySelectorAll(".sentence");

  for (let s of sentences) {

    sentences.forEach(x => x.classList.remove("active"));

    s.classList.add("active");

    await new Promise(resolve => {

      const msg = new SpeechSynthesisUtterance(s.innerText);

      msg.lang = "en-US";

      msg.rate = speed === "slow" ? 0.55 : 0.8;

      msg.onend = resolve;

      speechSynthesis.speak(msg);

    });

  }

  sentences.forEach(x => x.classList.remove("active"));

}