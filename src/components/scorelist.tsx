import type { interfaceText, Language } from "../model"

export function ScoreList({
  scores,
  text,
  playerColors,
}: {
  scores: number[]
  text: (typeof interfaceText)[Language]
  playerColors: string[]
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
              {text.player} {index + 1}
            </span>
            <strong>{score}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}