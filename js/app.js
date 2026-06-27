const game = new ScrambleGame();

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const screens = {
  home: $('#screen-home'),
  game: $('#screen-game'),
  result: $('#screen-result')
};

function showScreen(name) {
  Object.keys(screens).forEach(key => {
    screens[key].classList.toggle('active', key === name);
  });
}

function initStars() {
  const container = $('.stars');
  for (let i = 0; i < 120; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--dur', (Math.random() * 3 + 2) + 's');
    star.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(star);
  }
}

function initShapes() {
  const container = $('.floating-shapes');
  const colors = ['#6C5CE7', '#FDCB6E', '#00B894', '#FF7675', '#A29BFE', '#FD79A8'];
  for (let i = 0; i < 8; i++) {
    const shape = document.createElement('div');
    shape.className = 'shape';
    const size = Math.random() * 200 + 100;
    shape.style.width = size + 'px';
    shape.style.height = size + 'px';
    shape.style.left = Math.random() * 100 + '%';
    shape.style.top = Math.random() * 100 + '%';
    shape.style.background = colors[i % colors.length];
    shape.style.animationDelay = (i * 2.5) + 's';
    shape.style.animationDuration = (Math.random() * 15 + 15) + 's';
    container.appendChild(shape);
  }
}

const deselectAll = (selector) => {
  $$(selector).forEach(el => el.classList.remove('selected'));
};

const ageGroups = {
  easy: 'Ages 5-7',
  moderate: 'Ages 8-10',
  hard: 'Ages 11-13',
  champion: 'Ages 14-15'
};

const categoryEmoji = {
  countries: '🌍',
  animals: '🐾'
};

$$('.btn-category').forEach(btn => {
  btn.addEventListener('click', () => {
    deselectAll('.btn-category');
    btn.classList.add('selected');
    game.category = btn.dataset.category;
  });
});

$$('.btn-difficulty').forEach(btn => {
  btn.addEventListener('click', () => {
    deselectAll('.btn-difficulty');
    btn.classList.add('selected');
    game.difficulty = btn.dataset.difficulty;
  });
});

$('#btn-start').addEventListener('click', () => {
  if (!$('.btn-category.selected') || !$('.btn-difficulty.selected')) {
    $('#btn-start').style.animation = 'shake 0.4s ease';
    setTimeout(() => { $('#btn-start').style.animation = ''; }, 500);
    return;
  }
  startGame();
});

$('#btn-back-home').addEventListener('click', () => {
  game.stopTimer();
  showScreen('home');
});

function startGame() {
  game.reset();
  game.category = $('.btn-category.selected').dataset.category;
  game.difficulty = $('.btn-difficulty.selected').dataset.difficulty;
  $('#game-category').textContent = categoryEmoji[game.category] + ' ' +
    game.category.charAt(0).toUpperCase() + game.category.slice(1);
  $('#game-difficulty').textContent = game.difficulty.charAt(0).toUpperCase() +
    game.difficulty.slice(1);
  showScreen('game');
  loadNextWord();
}

function loadNextWord() {
  const hasNext = game.nextWord();
  if (!hasNext) {
    showResults();
    return;
  }
  $('#round-counter').textContent = `Round ${game.round}/${game.totalRounds}`;
  $('#score-display').textContent = game.score;
  $('#hint-count').textContent = `${game.hintsUsed}/${game.maxHints}`;
  $('#feedback').className = 'feedback';
  $('#feedback').style.display = 'none';
  $('#answer-input').value = '';
  $('#answer-input').disabled = false;
  $('#answer-input').focus();
  $('#btn-submit').disabled = false;
  $('#btn-hint').disabled = false;
  $('#btn-skip').disabled = false;
  renderScrambledWord();
  updateHintDisplay();
  resetTimerBar();
  game.startTimer(updateTimer, onTimeUp);
}

function renderScrambledWord() {
  const container = $('#scrambled-letters');
  container.innerHTML = '';
  const scrambled = game.scrambled;
  scrambled.split('').forEach((letter, i) => {
    const tile = document.createElement('span');
    tile.className = 'letter-tile';
    tile.textContent = letter;
    tile.style.animationDelay = (i * 0.05) + 's';
    container.appendChild(tile);
  });
}

function updateHintDisplay() {
  const display = game.getRevealedDisplay();
  $('#hint-display').textContent = display;
}

function resetTimerBar() {
  const fill = $('#timer-fill');
  fill.style.width = '100%';
  fill.className = 'timer-fill';
}

function updateTimer(timeLeft) {
  const total = game.timeLimit;
  const pct = (timeLeft / total) * 100;
  const fill = $('#timer-fill');
  fill.style.width = Math.max(0, pct) + '%';
  fill.className = 'timer-fill';
  if (pct <= 25) fill.classList.add('critical');
  else if (pct <= 50) fill.classList.add('warning');
  $('#timer-text').textContent = timeLeft + 's';
}

function onTimeUp() {
  $('#answer-input').disabled = true;
  $('#btn-submit').disabled = true;
  $('#btn-hint').disabled = true;
  $('#btn-skip').disabled = true;
  showFeedback(false, '⏰ Time\'s up!', game.currentWord.display);
  setTimeout(() => {
    if (game.round >= game.totalRounds) {
      showResults();
    } else {
      loadNextWord();
    }
  }, 2000);
}

function showFeedback(isCorrect, message, answer) {
  const fb = $('#feedback');
  fb.className = 'feedback show';
  fb.classList.add(isCorrect ? 'correct' : 'wrong');
  fb.innerHTML = message;
  if (answer) {
    const reveal = document.createElement('div');
    reveal.className = 'answer-reveal';
    reveal.textContent = `Answer: ${answer}`;
    fb.appendChild(reveal);
  }
  fb.style.display = 'block';
}

$('#btn-submit').addEventListener('click', handleSubmit);

$('#answer-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSubmit();
});

function handleSubmit() {
  if (!game.isPlaying) return;
  const input = $('#answer-input');
  const answer = input.value.trim();
  if (!answer) {
    input.style.animation = 'shake 0.4s ease';
    setTimeout(() => { input.style.animation = ''; }, 500);
    return;
  }
  const result = game.submitAnswer(answer);
  input.disabled = true;
  $('#btn-submit').disabled = true;
  $('#btn-hint').disabled = true;
  $('#btn-skip').disabled = true;
  game.stopTimer();

  if (result.correct) {
    const bonusText = result.bonus > 0 ? ` (+${result.bonus} bonus)` : '';
    showFeedback(true, `✅ Correct! +${result.points} points${bonusText}`);
    createMiniConfetti();
    $('#score-display').textContent = game.score;
    setTimeout(() => {
      if (game.round >= game.totalRounds) {
        showResults();
      } else {
        loadNextWord();
      }
    }, 1200);
  } else {
    showFeedback(false, '❌ Not quite!', game.currentWord.display);
    setTimeout(() => {
      if (game.round >= game.totalRounds) {
        showResults();
      } else {
        loadNextWord();
      }
    }, 2000);
  }
}

$('#btn-hint').addEventListener('click', () => {
  const hint = game.getHint();
  if (hint) {
    renderScrambledWord();
    updateHintDisplay();
    $('#hint-count').textContent = `${game.hintsUsed}/${game.maxHints}`;
    const tiles = $$('.letter-tile');
    if (tiles[hint.index]) {
      tiles[hint.index].classList.add('revealed');
    }
  }
  if (game.hintsUsed >= game.maxHints) {
    $('#btn-hint').disabled = true;
  }
});

$('#btn-skip').addEventListener('click', () => {
  if (!game.isPlaying) return;
  game.stopTimer();
  game.skipWord();
  $('#answer-input').disabled = true;
  $('#btn-submit').disabled = true;
  $('#btn-hint').disabled = true;
  $('#btn-skip').disabled = true;
  showFeedback(false, '⏭ Skipped!', game.currentWord.display);
  setTimeout(() => {
    if (game.round >= game.totalRounds) {
      showResults();
    } else {
      loadNextWord();
    }
  }, 1500);
});

function showResults() {
  const stats = game.endGame();
  showScreen('result');
  const pct = Math.round((stats.correct / stats.total) * 100);
  $('#result-icon').textContent = pct >= 80 ? '🏆' : pct >= 50 ? '🌟' : '💪';
  $('#result-title').textContent = pct >= 80 ? 'Amazing!' : pct >= 50 ? 'Good Job!' : 'Keep Trying!';
  $('#result-subtitle').textContent = `${stats.category} · ${stats.difficulty} · ${ageGroups[stats.difficulty]}`;
  $('#result-score').textContent = stats.score;
  $('#result-correct').textContent = `${stats.correct}/${stats.total}`;
  $('#result-skipped').textContent = stats.skipped;
  $('#result-accuracy').textContent = pct + '%';
  if (pct >= 80) createFullConfetti();
}

$('#btn-replay').addEventListener('click', () => {
  hideConfetti();
  startGame();
});

$('#btn-menu').addEventListener('click', () => {
  hideConfetti();
  showScreen('home');
});

function createMiniConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  const colors = ['#FDCB6E', '#FF7675', '#00B894', '#6C5CE7', '#FD79A8', '#A29BFE', '#00CEC9'];
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.width = (Math.random() * 8 + 4) + 'px';
    piece.style.height = (Math.random() * 8 + 4) + 'px';
    piece.style.setProperty('--fall-dur', (Math.random() * 2 + 1.5) + 's');
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    container.appendChild(piece);
  }
  setTimeout(() => container.remove(), 4000);
}

function createFullConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  container.id = 'confetti-full';
  document.body.appendChild(container);
  const colors = ['#FDCB6E', '#FF7675', '#00B894', '#6C5CE7', '#FD79A8', '#A29BFE', '#00CEC9', '#F093FB'];
  for (let i = 0; i < 100; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.width = (Math.random() * 10 + 5) + 'px';
    piece.style.height = (Math.random() * 10 + 5) + 'px';
    piece.style.setProperty('--fall-dur', (Math.random() * 3 + 2) + 's');
    piece.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(piece);
  }
}

function hideConfetti() {
  const el = document.getElementById('confetti-full');
  if (el) el.remove();
}

function updateAgeInfo() {
  const selected = $('.btn-difficulty.selected');
  if (selected) {
    const diff = selected.dataset.difficulty;
    $('#age-group-info').textContent = ageGroups[diff] || '';
  }
}

$$('.btn-difficulty').forEach(btn => {
  btn.addEventListener('click', updateAgeInfo);
});
updateAgeInfo();

initStars();
initShapes();
showScreen('home');
