import { useEffect, useState } from 'react'
import './App.css'
import {
  interfaceText,
  languageNames,
  playerColorPalette,
  startPanelText,
  type GameSetup,
  type GameStatus,
  type Language,
  type Score,
} from './model';
import { ScoreList } from './components/scorelist';

const playerSetupStorageKey = 'alle-luegen-player-setup'
const gameSetupStorageKey = 'alle-luegen-game-setup'

const TimerDuration = 5 // seconds

function loadPlayerSetup(): { playerCount: number; playerNames: string[] } {
  try {
    const savedSetup = localStorage.getItem(playerSetupStorageKey)

    if (!savedSetup) {
      return { playerCount: 2, playerNames: ['', ''] }
    }

    const parsedSetup = JSON.parse(savedSetup) as {
      playerCount?: unknown
      playerNames?: unknown
    }
    const playerCount =
      typeof parsedSetup.playerCount === 'number'
        ? Math.max(2, Math.min(16, Math.floor(parsedSetup.playerCount)))
        : 2
    const savedNames = Array.isArray(parsedSetup.playerNames)
      ? parsedSetup.playerNames
      : []

    return {
      playerCount,
      playerNames: Array.from(
        { length: playerCount },
        (_, index) =>
          typeof savedNames[index] === 'string'
            ? savedNames[index].slice(0, 30)
            : '',
      ),
    }
  } catch (error) {
    console.warn('Unable to load saved player names', error)
    return { playerCount: 2, playerNames: ['', ''] }
  }
}

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
      ;[shuffled[index], shuffled[randomIndex]] = [
        shuffled[randomIndex],
        shuffled[index],
      ]
  }

  return shuffled
}

function clearGameSetup() {
  try {
    localStorage.removeItem(gameSetupStorageKey)
  } catch (error) {
    console.warn('Unable to clear saved player names', error)
  }
}

function saveGameSetup(setup: GameSetup) {
  try {
    localStorage.setItem(gameSetupStorageKey, JSON.stringify(setup))
  } catch (error) {
    console.warn('Unable to save game setup', error)
  }
}

function App() {
  const [initialPlayerSetup] = useState(loadPlayerSetup)
  const [language, setLanguage] = useState<Language | null>(null)
  const [status, setStatus] = useState<GameStatus>('language')

  const [withTimeout, setWithTimeout] = useState(false)
  const [timer, setTimer] = useState<number | null>(null)

  const [playerCount, setPlayerCount] = useState(
    initialPlayerSetup.playerCount,
  )
  const [questions, setQuestions] = useState<string[]>([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [scores, setScores] = useState<Score[]>([])
  const [playerColors, setPlayerColors] = useState<string[]>([])
  const [playerNames, setPlayerNames] = useState<string[]>(
    initialPlayerSetup.playerNames,
  )

  useEffect(() => {
    try {
      const savedSetup = localStorage.getItem(gameSetupStorageKey)

      if (!savedSetup) {
        return
      }

      const parsedSetup = JSON.parse(savedSetup) as GameSetup

      if (
        typeof parsedSetup.language === 'string' &&
        typeof parsedSetup.status === 'string' &&
        Array.isArray(parsedSetup.questions) &&
        Array.isArray(parsedSetup.scores) &&
        typeof parsedSetup.currentPlayerIndex === 'number' &&
        typeof parsedSetup.questionIndex === 'number' &&
        Array.isArray(parsedSetup.playerColors)
      ) {
        setLanguage(parsedSetup.language)
        setQuestions(parsedSetup.questions)
        setScores(parsedSetup.scores)
        setQuestionIndex(parsedSetup.questionIndex)
        setPlayerColors(parsedSetup.playerColors)
        setStatus(parsedSetup.status)
        setWithTimeout(parsedSetup.withTimeout)
        setTimer(parsedSetup.timer)
      }
    } catch (error) {
      console.warn('Unable to load saved game setup', error)
    }
  }, [])


  useEffect(() => {
    if (language && status === 'playing') {
      saveGameSetup({
        language,
        status,
        questions,
        scores,
        currentPlayerIndex: questionIndex % playerCount,
        questionIndex,
        playerColors,
        withTimeout,
        timer,
      })
    }
  }, [language, status, questions, scores, questionIndex, playerColors, playerCount])

  // count timer down if it is running
  useEffect(() => {
    if (timer === null) {
      return
    }

    if (timer <= 0) {
      // answerQuestion(false)
      return
    }

    const timerId = setTimeout(() => {
      setTimer((currentTimer) => (currentTimer !== null ? currentTimer - 1 : null))
    }, 1000)

    return () => clearTimeout(timerId)
  }, [timer])

  useEffect(() => {
    try {
      localStorage.setItem(
        playerSetupStorageKey,
        JSON.stringify({ playerCount, playerNames }),
      )
    } catch (error) {
      console.warn('Unable to save player names', error)
    }
  }, [playerCount, playerNames])

  const selectLanguage = (selectedLanguage: Language) => {
    setLanguage(selectedLanguage)
    setStatus('rules')
  }

  const updatePlayerCount = (count: number) => {
    const nextCount = Math.max(2, Math.min(16, count))
    setPlayerCount(nextCount)
    setPlayerNames((currentNames) =>
      Array.from(
        { length: nextCount },
        (_, index) => currentNames[index] ?? '',
      ),
    )
  }

  const updatePlayerName = (index: number, name: string) => {
    setPlayerNames((currentNames) =>
      currentNames.map((currentName, currentIndex) =>
        currentIndex === index ? name : currentName,
      ),
    )
  }

  const getPlayerName = (index: number) =>
    playerNames[index]?.trim() ||
    `${interfaceText[language ?? 'de'].player} ${index + 1}`

  const startGame = async () => {
    if (!language || playerCount < 2) {
      return
    }

    setStatus('loading')

    try {
      const response = await fetch(`./data/data_${language}.txt`)

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const text = await response.text()
      const loadedQuestions = text
        .split(/\r?\n/)
        .map((question) => question.trim())
        .filter(Boolean)

      if (loadedQuestions.length === 0) {
        throw new Error('The question file is empty')
      }

      const questtionsProUser = loadedQuestions.length / playerCount
      const questionsToUse = Math.floor(questtionsProUser) * playerCount

      setQuestions(shuffle(loadedQuestions.slice(0, questionsToUse)))
      
      setQuestionIndex(0)

      setScores(Array.from({ length: playerCount }, (_, index) => ({ playerIndex: index, score: 0 })))
      setPlayerColors(shuffle(playerColorPalette).slice(0, playerCount))
      setStatus('playing')
    } catch (error) {
      console.error('Unable to load game questions', error)
      setStatus('error')
    }
  }

  const answerQuestion = (passed: boolean) => {
    const currentPlayer = questionIndex % playerCount

    if (passed) {
      setScores((currentScores) =>
        currentScores.map((score) =>
          score.playerIndex === currentPlayer ? { ...score, score: score.score + 1 } : score,
        )
      )
    }

    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((currentIndex) => currentIndex + 1)
      setTimer(null) // Reset timer for the next question
    } else {
      setStatus('finished')
      clearGameSetup()
    }
  }

  const newGame = () => {
    setLanguage(null)
    setQuestions([])
    setQuestionIndex(0)
    setScores([])
    clearGameSetup()
    setStatus('language')
    setWithTimeout(false)
    setTimer(null)
  }

  if (status === 'language') {
    return (
      <main className="app">
        <section className="panel language-panel">
          <p className="eyebrow">{interfaceText.en.title}!</p>
          <h1>Select a language</h1>
          <div className="language-list">
            {(Object.keys(languageNames) as Language[]).map((code) => (
              <button
                type="button"
                className="language-button"
                key={code}
                onClick={() => selectLanguage(code)}
              >
                {languageNames[code]}
              </button>
            ))}
          </div>
        </section>
      </main>
    )
  }

  if (status === 'rules') {
    const selectedLanguage = language ?? 'de'
    const rules = startPanelText[selectedLanguage]
    const text = interfaceText[selectedLanguage]

    return (
      <main className="app">
        <section className="panel rules-panel">
          <p className="eyebrow">{text.title}</p>
          <h1>{rules.title}</h1>
          <div className="rules-grid">
            <section className="rules-language">
              <ul>
                {rules.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </section>
          </div>
          <button
            type="button"
            className="start-button"
            onClick={() => setStatus('players')}
          >
            {text.start}
          </button>
          <button
            type="button"
            className="start-button"
            style={{marginTop: '1em'}}
            onClick={() => { setWithTimeout(true); setStatus('players') }}
          >
            {text.startWithTimeout}
          </button>
        </section>
      </main>
    )
  }

  const text = interfaceText[language ?? 'de']

  if (status === 'players') {
    return (
      <main className="app">
        <section className="panel player-panel">
          <p className="eyebrow">{text.title}</p>
          <h1>{text.playerCount}</h1>
          <form
            className="player-form"
            onSubmit={(event) => {
              event.preventDefault()
              void startGame()
            }}
          >
            <div className="player-counter">
              <button
                type="button"
                className="counter-button"
                onClick={() => updatePlayerCount(playerCount - 1)}
                disabled={playerCount <= 2}
                aria-label={text.decrease}
              >
                -
              </button>
              <input
                type="number"
                min="2"
                max="16"
                required
                value={playerCount}
                onChange={(event) =>
                  updatePlayerCount(Number(event.target.value))
                }
                aria-label={text.playerCount}
              />
              <button
                type="button"
                className="counter-button"
                onClick={() => updatePlayerCount(playerCount + 1)}
                disabled={playerCount >= 16}
                aria-label={text.increase}
              >
                +
              </button>
            </div>
            <div className="player-names">
              {Array.from({ length: playerCount }, (_, index) => (
                <label className="player-name-field" key={index}>
                  <span>
                    {text.playerName} {index + 1}
                  </span>
                  <input
                    type="text"
                    className="player-name-input"
                    value={playerNames[index] ?? ''}
                    onChange={(event) =>
                      updatePlayerName(index, event.target.value)
                    }
                    placeholder={`${text.player} ${index + 1}`}
                    maxLength={30}
                  />
                </label>
              ))}
            </div>
            <button type="submit" className="start-button">
              {text.start}
            </button>
          </form>
        </section>
      </main>
    )
  }

  if (status === 'loading') {
    return (
      <main className="app">
        <section className="panel status-panel" aria-live="polite">
          <p className="eyebrow">{text.title}</p>
          <h1>{text.loading}</h1>
        </section>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="app">
        <section className="panel status-panel" role="alert">
          <p className="eyebrow">{text.title}</p>
          <h1>{text.error}</h1>
        </section>
      </main>
    )
  }

  if (status === 'finished') {
    return (
      <main className="app">
        <section className="panel status-panel finished-panel">
          <p className="eyebrow">{text.title}</p>
          <h1>{text.finished}</h1>
          <ScoreList
            scores={scores.sort((a, b) => b.score - a.score)}
            text={text}
            playerColors={playerColors}
            getPlayerName={getPlayerName}
          />
        </section>
      </main>
    )
  }


  return (
    <main className="app">
      <section className="panel game-panel">
        <p className="eyebrow">{text.title}</p>
        <p className="question-count">
          {text.round}: {Math.floor((questionIndex + 1) / playerCount) + 1} / {Math.floor(questions.length / playerCount)}
          <br />
          {text.question}: {questionIndex + 1} / {questions.length}
        </p>
        {
          (withTimeout) ?
            (timer == null ? (
              <button
                type="button"
                className="start-timer-button"
                style={{backgroundColor: playerColors[questionIndex % playerCount]}}
                onClick={() => setTimer(TimerDuration)}
              >
                <h1>{getPlayerName(questionIndex % playerCount)}</h1>
                <h2 style={{color: 'black', marginTop: '1rem'}}>{questions[questionIndex]}</h2>
              </button>
            )
            : (
              <>
              <p
                className="current-player"
                style={{ backgroundColor: playerColors[questionIndex % playerCount] }}
              >
                {getPlayerName(questionIndex % playerCount)}
              </p>
              <h1 className="question">{questions[questionIndex]}</h1>

              <p className='timer'>Timer: 
              { timer <= 0 ? (
                <span className="timer-expired"> {text.timeExpired}</span>
              ) : <span className="timer"> {timer}</span>}
              </p>
              <div className="answer-buttons">
                <button
                  type="button"
                  className="answer-button pass-button"
                  onClick={() => answerQuestion(true)}
                >
                  <img src="./pass-icon.svg" alt="" aria-hidden="true" />
                  {text.pass}
                </button>
                <button
                  type="button"
                  className="answer-button no-button"
                  onClick={() => answerQuestion(false)}
                >
                  <img src="./no-icon.svg" alt="" aria-hidden="true" />
                  {text.no}
                </button>
              </div>
            </>
            )) : (
              <>
              <p
                className="current-player"
                style={{ backgroundColor: playerColors[questionIndex % playerCount] }}
              >
                {getPlayerName(questionIndex % playerCount)}
              </p>
              <h1 className="question">{questions[questionIndex]}</h1>
              <div className="answer-buttons">
                <button
                  type="button"
                  className="answer-button pass-button"
                  onClick={() => answerQuestion(true)}
                >
                  <img src="./pass-icon.svg" alt="" aria-hidden="true" />
                  {text.pass}
                </button>
                <button
                  type="button"
                  className="answer-button no-button"
                  onClick={() => answerQuestion(false)}
                >
                  <img src="./no-icon.svg" alt="" aria-hidden="true" />
                  {text.no}
                </button>
              </div>
            </>)
        }

        <ScoreList
          scores={scores.sort((a, b) => b.playerIndex - a.playerIndex)}
          text={text}
          playerColors={playerColors}
          getPlayerName={getPlayerName}
        />
        <button
          type="button"
          className="new-game-button"
          onClick={() => newGame()}
        >
          {text.newGame}
        </button>
      </section>
    </main>
  )
}



export default App
