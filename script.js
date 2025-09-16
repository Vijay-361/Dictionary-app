const input = document.getElementById('inputword');
const wordTitle = document.getElementById('wordtitle');
const meaning = document.getElementById('meaning');
const audio = document.getElementById('audio');

input.addEventListener('keyup', async (e) => {
  if (e.key === 'Enter') {
    const word = input.value.trim();
    if (!word) return;

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      const def = data[0].meanings[0].definitions[0].definition;
      const audioURL = data[0].phonetics[0]?.audio;

      wordTitle.textContent = `Word Title: ${word}`;
      meaning.textContent = `Meaning: ${def}`;
      audio.src = audioURL || '';
      audio.style.display = audioURL ? 'block' : 'none';
    } catch (err) {
      wordTitle.textContent = 'Word Title: Not found';
      meaning.textContent = 'Meaning: No definition available.';
      audio.style.display = 'none';
    }
  }
});
