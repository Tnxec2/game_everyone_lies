import type { interfaceText, Language } from "../model"

export function ScoreList({
  scores,
  text,
  playerColors,
  getPlayerName,
}: {
  scores: number[]
  text: (typeof interfaceText)[Language]
  playerColors: string[]
  getPlayerName: (index: number) => string
}) {
  return (
    <div className="score-list">
      <p className="score-title">{text.score}</p>
      <div className="score-grid">
        {scores.map((score, index) => (
          <div
            className="score-item"
            key={index}
            style={{ borderLeftColor: playerColors[index] }}
          >
            <span style={{ color: playerColors[index] }}>
              {getPlayerName(index)}
            </span>
            <strong>{score}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}