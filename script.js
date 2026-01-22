let players = [];
let spy = "";
let index = 0;

function startGame() {
  const inputs = document.querySelectorAll('#setup input');
  players = Array.from(inputs).map(i => i.value).filter(v => v);
  if(players.length < 3) { alert("Enter at least 3 players!"); return; }
  spy = players[Math.floor(Math.random()*players.length)];
  index = 0;
  showPass();
}

function hideAll() {
  document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));
}

function showPass() {
  hideAll();
  const pass = document.getElementById('pass');
  pass.classList.remove('hidden');
  document.getElementById('currentPlayer').innerText = players[index];
  document.getElementById('counter').innerText = `Player ${index+1} of ${players.length}`;
}

function showReveal() {
  hideAll();
  const reveal = document.getElementById('reveal');
  reveal.classList.remove('hidden');
  const roleText = document.getElementById('roleText');
  roleText.innerText = players[index]===spy ? "SPY 😈" : "CIVILIAN 🙂";
  document.getElementById('flipInner').classList.remove('flipped');
}

function flipCard() {
  document.getElementById('flipInner').classList.toggle('flipped');
}

function nextPlayer() {
  index++;
  if(index >= players.length){
    hideAll();
    document.getElementById('end').classList.remove('hidden');
  } else {
    showPass();
  }
}
