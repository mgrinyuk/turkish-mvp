async function loadLesson() {
  const response = await fetch("lessons/lesson1.json");
  const lesson = await response.json();

  const lessonArea = document.getElementById("lessonArea");

  lessonArea.innerHTML = `
    <h2>${lesson.title}</h2>
    <p><b>Topic:</b> ${lesson.topic}</p>

    <h3>Vocabulary</h3>
    <ul>
      ${lesson.vocab.map(word => `
        <li>
          <b>${word.tr}</b> — ${word.ru}
          <button onclick="playAudio('${word.audio}')">🔊</button>
        </li>
      `).join("")}
    </ul>

    <h3>Phrases</h3>
    <ul>
      ${lesson.phrases.map(phrase => `
        <li>
          <b>${phrase.tr}</b><br/>
          ${phrase.ru}
          <button onclick="playAudio('${phrase.audio}')">🔊</button>
        </li>
      `).join("")}
    </ul>

    <h3>Text: ${lesson.text.title}</h3>
    <p>${lesson.text.content}</p>
    <button onclick="playAudio('${lesson.text.audio}')">🔊 Listen to text</button>
  `;
}

function playAudio(path) {
  const audio = new Audio(path);
  audio.play();
}

document.getElementById("loadLessonBtn").addEventListener("click", loadLesson);
