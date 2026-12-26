import type { interfaceText, Language, Score } from "../model"

export function ScoreList({
  scores,
  text,
  playerColors,
  getPlayerName,
}: {
  scores: Score[]
  text: (typeof interfaceText)[Language]
  playerColors: string[]
  getPlayerName: (index: number) => string
}) {
  return (
    <div className="score-list">
      <p className="score-title">{text.score}</p>
      <div className="score-grid">
        {scores
        .map(score => (
          <div
            className="score-item"
            key={score.playerIndex}
            style={{ borderLeftColor: playerColors[score.playerIndex] }}
          >
            <span style={{ color: playerColors[score.playerIndex] }}>
              {getPlayerName(score.playerIndex)}
            </span>
            <strong>{score.score}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}