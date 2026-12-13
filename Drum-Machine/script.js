const display = document.getElementById('display');
const pads = document.querySelectorAll('.drum-pad');

function triggerPad(pad) {
  if (!pad) return;

  const audio = pad.querySelector('audio.clip');
  if (!audio) return;

  audio.currentTime = 0;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }

  display.innerText = pad.dataset.name || pad.id;

  pad.classList.add('active');
  setTimeout(() => {
    pad.classList.remove('active');
  }, 120);
}

pads.forEach((pad) => {
  pad.addEventListener('click', () => triggerPad(pad));
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toUpperCase();
  const audio = document.getElementById(key);
  if (audio && audio.classList.contains('clip')) {
    triggerPad(audio.closest('.drum-pad'));
  }
});