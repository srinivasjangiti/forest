const WHISPERS = [
  'This response used roughly as much energy as keeping a small LED bulb lit for a few minutes.',
  'A quiet estimate: about a spoonful of water evaporated for data-center cooling, give or take.',
  'Estimates carry uncertainty — hardware, grid mix, and batching all shift the true cost.',
  'Forest never scores you. It simply makes the invisible visible, the way a window makes weather visible.',
];

const timeButtons = document.querySelectorAll('[data-time-btn]');
const root = document.documentElement;
const whisperText = document.getElementById('whisper-text');
const whisperNext = document.getElementById('whisper-next');

function detectTimeOfDay() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 8) return 'dawn';
  if (hour >= 8 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'dusk';
  return 'night';
}

function setTimeOfDay(time) {
  root.setAttribute('data-time', time);
  timeButtons.forEach((btn) => {
    const active = btn.getAttribute('data-time-btn') === time;
    btn.setAttribute('aria-pressed', String(active));
  });
}

setTimeOfDay(detectTimeOfDay());

timeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const time = btn.getAttribute('data-time-btn');
    if (time) setTimeOfDay(time);
  });
});

let whisperIndex = 0;
if (whisperNext && whisperText) {
  whisperNext.addEventListener('click', () => {
    whisperIndex = (whisperIndex + 1) % WHISPERS.length;
    whisperText.textContent = WHISPERS[whisperIndex];
  });
}
