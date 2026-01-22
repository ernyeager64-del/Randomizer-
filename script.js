
let players = [];
let spy = "";
let index = 0;

function startGame() {
  const inputs = document.querySelectorAll('input');
  players = Array.from(inputs).map(i => i.value).filter(v => v);
  spy = players[Math.floor(Math.random() * players.length)];
  index = 0;
  showPass();
}

function showPass() {
  hideAll();
  document.getElementById('pass').classList.remove('hidden');
  document.getElementById('currentPlayer').innerText = players[index];
  document.getElementById('counter').innerText =
    `Player ${index + 1} of ${players.length}`;
}

function showReveal() {
  hideAll();
  document.getElementById('reveal').classList.remove('hidden');
  document.getElementById('roleText').innerText =
    players[index] === spy ? "SPY 😈" : "CIVILIAN 🙂";
  document.getElementById('flipInner').classList.remove('flipped');
}

function flipCard() {
  document.getElementById('flipInner').classList.toggle('flipped');
}

function nextPlayer() {
  index++;
  if (index >= players.length) {
    hideAll();
    document.getElementById('end').classList.remove('hidden');
  } else {
    showPass();
  }
}

function hideAll() {
  document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
}
