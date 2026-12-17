export type Language = 'de' | 'en' | 'ru'

export type GameStatus =
  | 'language'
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

export const interfaceText = {
  de: {
    title: 'Alle lügen! (Weihnachtsedition)',
    choose: 'Sprache wählen',
    playerCount: 'Anzahl der Spieler',
    decrease: 'Einen Spieler weniger',
    increase: 'Einen Spieler mehr',
    start: 'Spiel starten',
    player: 'Spieler',
    loading: 'Fragen werden geladen…',
    round: 'Runde',
    rounds: 'Runden',
    question: 'Frage',
    pass: 'Pass',
    no: 'Ne',
    score: 'Spielstand',
    finished: 'Das Spiel ist zu Ende!',
    error: 'Die Fragen konnten nicht geladen werden.',
  },
  en: {
    title: 'Everyone Lies! (Christmas Edition)',
    choose: 'Choose a language',
    playerCount: 'Number of players',
    decrease: 'One fewer player',
    increase: 'One more player',
    start: 'Start game',
    player: 'Player',
    loading: 'Loading questions…',
    round: 'Round',
    rounds: 'Rounds',
    question: 'Question',
    pass: 'Pass',
    no: 'No',
    score: 'Score',
    finished: 'The game is over!',
    error: 'The questions could not be loaded.',
  },
  ru: {
    title: 'Все лгут! (Рождественская версия)',
    choose: 'Выберите язык',
    playerCount: 'Количество игроков',
    decrease: 'Убрать одного игрока',
    increase: 'Добавить одного игрока',
    start: 'Начать игру',
    player: 'Игрок',
    loading: 'Загружаем вопросы…',
    round: 'Раунд',
    rounds: 'Раунды',
    question: 'Вопрос',
    pass: 'Пас',
    no: 'Нет',
    score: 'Счёт',
    finished: 'Игра окончена!',
    error: 'Не удалось загрузить вопросы.',
  },
} satisfies Record<Language, Record<string, string>>

export const playerColorPalette = [
  '#FF0000',
  '#00FFFF',
  '#0000FF',
  '#00008B',
  '#ADD8E6',
  '#800080',
  '#FFFF00',
  '#00FF00',
  '#FF00FF',
  '#FFC0CB',
  '#C0C0C0',
  '#FFA500',
  '#A52A2A',
  '#800000',
  '#008000',
  '#808000'
]