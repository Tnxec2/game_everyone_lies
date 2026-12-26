export type Language = 'de' | 'en' | 'ru'

export type GameStatus =
  | 'language'
  | 'rules'
  | 'players'
  | 'loading'
  | 'playing'
  | 'finished'
  | 'error'

export const languageNames: Record<Language, string> = {
  de: 'Deutsch',
  en: 'English',
  ru: 'Русский',
}

export type GameSetup = {
  language: Language,
  status: GameStatus,
  questions: string[],
  scores: Score[],
  currentPlayerIndex: number,
  questionIndex: number,
  playerColors: string[],
  withTimeout: boolean,
  timer: number | null,
}

export type Score = {
  playerIndex: number,
  score: number,
}

export const startPanelText = {
  de: {
    title: 'Spielregeln',
    rules: [
      'Mindestens zwei Spieler nehmen teil.',
      'Jeder Spieler bekommt der Reihe nach eine Frage.',
      'Gib Antwort. Immer Lüge. Sei schnell!',
      'Andere Spieler entscheiden: war die Antwort eine Lüge und schnell genug, dann drücke "Pass", sonst "Ne".',
      'Am Ende gewinnt der Spieler mit den meisten Punkten.',
    ],
  },
  en: {
    title: 'Game Rules',
    rules: [
      'At least two players take part.',
      'Each player receives a question in turn.',
      'Give an answer. But always a lie. Be quick!',
      'Other players decide: if the answer was a lie and quick enough, press "Pass", otherwise press "No".',
      'At the end, the player with the most points wins.',
    ],
  },
  ru: {
    title: 'Правила игры',
    rules: [
      'Участвуют минимум два игрока.',
      'Каждый игрок по очереди получает вопрос.',
      'Дайте ответ. Но всегда лгите. Будьте быстры!',
      'Другие игроки решают: если ответ был ложью и был дан быстро, нажмите "Пас", иначе нажмите "Нет".',
      'В конце победит игрок с наибольшим количеством очков.',
    ],
  },
} satisfies Record<Language, { title: string; rules: string[] }>

export const interfaceText = {
  de: {
    title: 'Alle lügen! (Weihnachtsedition)',
    choose: 'Sprache wählen',
    playerCount: 'Anzahl der Spieler',
    playerName: 'Spielname',
    decrease: 'Einen Spieler weniger',
    increase: 'Einen Spieler mehr',
    start: 'Spiel starten',
    startWithTimeout: 'Spiel starten mit Zeitlimit',
    player: 'Spieler',
    loading: 'Fragen werden geladen…',
    round: 'Runde',
    rounds: 'Runden',
    question: 'Frage',
    pass: 'passt',
    no: 'Ne',
    score: 'Spielstand',
    finished: 'Das Spiel ist zu Ende!',
    error: 'Die Fragen konnten nicht geladen werden.',
    newGame: 'Neues Spiel',
    timer: 'Timer',
    timeExpired: 'Die Zeit ist abgelaufen!',
  },
  en: {
    title: 'Everyone Lies! (Christmas Edition)',
    choose: 'Choose a language',
    playerCount: 'Number of players',
    playerName: 'Player name',
    decrease: 'One fewer player',
    increase: 'One more player',
    start: 'Start game',
    startWithTimeout: 'Start game with timeout',
    player: 'Player',
    loading: 'Loading questions…',
    round: 'Round',
    rounds: 'Rounds',
    question: 'Question',
    pass: 'Ok',
    no: 'No',
    score: 'Score',
    finished: 'The game is over!',
    error: 'The questions could not be loaded.',
    newGame: 'New Game',
    timer: 'Timer',
    timeExpired: 'Time has expired!',
  },
  ru: {
    title: 'Все лгут! (Рождественская версия)',
    choose: 'Выберите язык',
    playerCount: 'Количество игроков',
    playerName: 'Имя игрока',
    decrease: 'Убрать одного игрока',
    increase: 'Добавить одного игрока',
    start: 'Начать игру',
    startWithTimeout: 'Начать игру с таймером',
    player: 'Игрок',
    loading: 'Загружаем вопросы…',
    round: 'Раунд',
    rounds: 'Раунды',
    question: 'Вопрос',
    pass: 'Хорошо',
    no: 'Нет',
    score: 'Счёт',
    finished: 'Игра окончена!',
    error: 'Не удалось загрузить вопросы.',
    newGame: 'Новая игра',
    timer: 'Таймер',
    timeExpired: 'Время вышло!',
  },
} satisfies Record<Language, Record<string, string>>

export const playerColorPalette = [
  '#FF0000',
  '#00FFFF',
  '#6363FC',
  '#FF682C',
  '#ADD8E6',
  '#C900C9',
  '#FFFF00',
  '#00FF00',
  '#FF68FF',
  '#FFC0CB',
  '#C0C0C0',
  '#FFA500',
  '#A52A2A',
  '#800000',
  '#008000',
  '#808000'
]