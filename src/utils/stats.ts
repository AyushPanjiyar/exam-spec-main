// Stats structure for each game
interface GuessTheNumberStats {
  [difficulty: string]: {
    bestTime: number;
    totalAttempts: number;
    wins: number;
    totalGamesPlayed: number;
    totalTimeSpent: number;
  };
}

interface TicTacToeStats {
  player1Wins: number;
  player2Wins: number;
  totalGamesPlayed: number;
  totalTimeSpent: number;
}

interface SealTheBoxStats {
  bestScore: number;
  totalGamesPlayed: number;
  totalTimeSpent: number;
}

interface GameStats {
  guessTheNumber: GuessTheNumberStats;
  ticTacToe: TicTacToeStats;
  sealTheBox: SealTheBoxStats;
}

const STATS_KEY = 'gameStats';

const getDefaultStats = (): GameStats => ({
  guessTheNumber: {
    easy: { bestTime: 0, totalAttempts: 0, wins: 0, totalGamesPlayed: 0, totalTimeSpent: 0 },
    medium: { bestTime: 0, totalAttempts: 0, wins: 0, totalGamesPlayed: 0, totalTimeSpent: 0 },
    hard: { bestTime: 0, totalAttempts: 0, wins: 0, totalGamesPlayed: 0, totalTimeSpent: 0 },
  },
  ticTacToe: {
    player1Wins: 0,
    player2Wins: 0,
    totalGamesPlayed: 0,
    totalTimeSpent: 0,
  },
  sealTheBox: {
    bestScore: 0,
    totalGamesPlayed: 0,
    totalTimeSpent: 0,
  },
});

export const getStats = (): GameStats => {
  const stored = localStorage.getItem(STATS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return getDefaultStats();
    }
  }
  return getDefaultStats();
};

export const updateStats = (stats: GameStats) => {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

export const updateGuessTheNumberStats = (difficulty: string, timeUsed: number, guesses: number, won: boolean) => {
  const stats = getStats();
  const diff = difficulty.toLowerCase();
  
  if (!stats.guessTheNumber[diff]) {
    stats.guessTheNumber[diff] = { bestTime: 0, totalAttempts: 0, wins: 0, totalGamesPlayed: 0, totalTimeSpent: 0 };
  }
  
  stats.guessTheNumber[diff].totalGamesPlayed += 1;
  stats.guessTheNumber[diff].totalTimeSpent += timeUsed;
  
  if (won) {
    stats.guessTheNumber[diff].wins += 1;
    if (stats.guessTheNumber[diff].bestTime === 0 || timeUsed > stats.guessTheNumber[diff].bestTime) {
      stats.guessTheNumber[diff].bestTime = timeUsed;
    }
  }
  
  stats.guessTheNumber[diff].totalAttempts += guesses;
  
  updateStats(stats);
};

export const updateTicTacToeStats = (winner: 'player1' | 'player2' | 'tie', moves: number, timeSpent: number) => {
  const stats = getStats();
  
  if (winner === 'player1') {
    stats.ticTacToe.player1Wins += 1;
  } else if (winner === 'player2') {
    stats.ticTacToe.player2Wins += 1;
  }
  
  stats.ticTacToe.totalGamesPlayed += 1;
  stats.ticTacToe.totalTimeSpent += timeSpent;
  
  updateStats(stats);
};

export const updateSealTheBoxStats = (boxesSealed: number, timeSpent: number) => {
  const stats = getStats();
  
  if (boxesSealed > stats.sealTheBox.bestScore) {
    stats.sealTheBox.bestScore = boxesSealed;
  }
  
  stats.sealTheBox.totalGamesPlayed += 1;
  stats.sealTheBox.totalTimeSpent += timeSpent;
  
  updateStats(stats);
};

export default { getStats, updateStats, updateGuessTheNumberStats, updateTicTacToeStats, updateSealTheBoxStats };
