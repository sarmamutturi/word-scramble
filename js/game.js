class ScrambleGame {
  constructor() {
    this.category = 'countries';
    this.difficulty = 'easy';
    this.words = [];
    this.currentWord = null;
    this.scrambled = '';
    this.score = 0;
    this.round = 0;
    this.totalRounds = 10;
    this.hintsUsed = 0;
    this.maxHints = 3;
    this.skipped = 0;
    this.correct = 0;
    this.timer = null;
    this.timeLeft = 0;
    this.timeLimit = 0;
    this.isPlaying = false;
    this.revealedLetters = [];
  }

  getTimeLimit() {
    const limits = { easy: 60, moderate: 45, hard: 30, champion: 20 };
    return limits[this.difficulty] || 60;
  }

  getPointsPerWord() {
    const points = { easy: 10, moderate: 20, hard: 35, champion: 50 };
    return points[this.difficulty] || 10;
  }

  getWordPool() {
    return WORDS[this.category][this.difficulty] || [];
  }

  shuffleWord(word) {
    const letters = word.toUpperCase().split('');
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    let result = letters.join('');
    if (result === word.toUpperCase() && word.length > 1) {
      return this.shuffleWord(word);
    }
    return result;
  }

  getFilteredWordPool() {
    const pool = this.getWordPool();
    const usedNames = new Set(this.words.map(w => w.original));
    return pool.filter(w => !usedNames.has(w));
  }

  nextWord() {
    if (this.round >= this.totalRounds) {
      this.endGame();
      return false;
    }
    const pool = this.getFilteredWordPool();
    if (pool.length === 0) {
      this.endGame();
      return false;
    }
    const word = pool[Math.floor(Math.random() * pool.length)];
    this.currentWord = { original: word, display: word.toUpperCase() };
    this.scrambled = this.shuffleWord(word);
    this.revealedLetters = [];
    this.timeLeft = this.getTimeLimit();
    this.timeLimit = this.getTimeLimit();
    this.hintsUsed = 0;
    this.round++;
    this.isPlaying = true;
    return true;
  }

  checkAnswer(answer) {
    if (!this.currentWord) return false;
    return answer.trim().toUpperCase() === this.currentWord.display;
  }

  getHint() {
    if (!this.currentWord || this.hintsUsed >= this.maxHints) return null;
    const word = this.currentWord.display;
    const unrevealed = [];
    for (let i = 0; i < word.length; i++) {
      if (!this.revealedLetters.includes(i)) {
        unrevealed.push(i);
      }
    }
    if (unrevealed.length === 0) return null;
    const idx = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    this.revealedLetters.push(idx);
    this.hintsUsed++;
    return { index: idx, letter: word[idx] };
  }

  getScrambledDisplay() {
    if (!this.currentWord) return '';
    const word = this.currentWord.display;
    const revealed = this.revealedLetters;
    return this.scrambled.split('').map((letter, i) => {
      return letter;
    }).join('');
  }

  getRevealedDisplay() {
    if (!this.currentWord) return '';
    return this.currentWord.display.split('').map((letter, i) => {
      return this.revealedLetters.includes(i) ? letter : '_';
    }).join(' ');
  }

  submitAnswer(answer) {
    if (!this.isPlaying || !this.currentWord) return { correct: false };
    const isCorrect = this.checkAnswer(answer);
    if (isCorrect) {
      const bonus = Math.floor(this.timeLeft / 5);
      const points = this.getPointsPerWord() + bonus;
      this.score += points;
      this.correct++;
      this.isPlaying = false;
      return { correct: true, points, bonus };
    }
    return { correct: false };
  }

  skipWord() {
    if (!this.isPlaying) return false;
    this.skipped++;
    this.isPlaying = false;
    return true;
  }

  endGame() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    return {
      score: this.score,
      correct: this.correct,
      skipped: this.skipped,
      total: this.totalRounds,
      category: this.category,
      difficulty: this.difficulty
    };
  }

  startTimer(onTick, onTimeUp) {
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.timeLeft--;
      if (onTick) onTick(this.timeLeft);
      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.timer = null;
        this.isPlaying = false;
        if (onTimeUp) onTimeUp();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  reset() {
    this.stopTimer();
    this.score = 0;
    this.round = 0;
    this.correct = 0;
    this.skipped = 0;
    this.currentWord = null;
    this.scrambled = '';
    this.isPlaying = false;
    this.words = [];
    this.revealedLetters = [];
  }
}
