import './StatBar.css'

function StatBar({ label, value }) {
  const progress = Math.min((value / 255) * 100, 100)

  return (
    <div className="stat-row">
      <span className="stat-row__label">{label}</span>
      <strong className="stat-row__value">{value}</strong>
      <div className="stat-row__track" aria-hidden="true">
        <div className="stat-row__fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}

export default StatBar
