import { useState } from 'react'
import './PokemonDetail.css'
import StatBar from '../StatBar/StatBar'
import { formatText, getTypeColor, PRIMARY_STATS, STAT_LABELS } from '../../utils/pokemon'

const TABS = ['about', 'base-stats']

function PokemonDetail({ pokemon, onBack }) {
  const [activeTab, setActiveTab] = useState('about')
  const primaryColor = getTypeColor(pokemon.types[0])
  const total = PRIMARY_STATS.reduce((sum, statKey) => sum + (pokemon.stats[statKey] ?? 0), 0)

  return (
    <section className="detail-screen" style={{ '--detail-accent': primaryColor }}>
      <div className="detail-screen__hero">
        <div className="detail-screen__toolbar">
          <button type="button" className="detail-icon-button" onClick={onBack} aria-label="Voltar">
            ←
          </button>
          <button type="button" className="detail-icon-button" aria-label="Favoritar">
            ♡
          </button>
        </div>

        <div className="detail-screen__title-row">
          <div>
            <h1>{formatText(pokemon.name)}</h1>
            <div className="detail-screen__types">
              {pokemon.types.map((type) => (
                <span key={type} className="detail-type-pill">
                  {formatText(type)}
                </span>
              ))}
            </div>
          </div>
          <span className="detail-screen__number">{pokemon.number}</span>
        </div>

        <div className="detail-screen__artwork">
          <img src={pokemon.image} alt={pokemon.name} />
        </div>
      </div>

      <div className="detail-screen__sheet">
        <nav className="detail-tabs" aria-label="Abas de detalhe">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`detail-tabs__item ${activeTab === tab ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'about' && 'About'}
              {tab === 'base-stats' && 'Base Stats'}
            </button>
          ))}
        </nav>

        {activeTab === 'about' && (
          <div className="detail-panel">
            <dl className="about-grid">
              <div>
                <dt>Species</dt>
                <dd>{pokemon.species}</dd>
              </div>
              <div>
                <dt>Height</dt>
                <dd>{pokemon.height.toFixed(1)} m</dd>
              </div>
              <div>
                <dt>Weight</dt>
                <dd>{pokemon.weight.toFixed(1)} kg</dd>
              </div>
              <div>
                <dt>Abilities</dt>
                <dd>{pokemon.abilities.join(', ')}</dd>
              </div>
            </dl>

            <div className="detail-section">
              <h2>Profile</h2>
              <p>{pokemon.genus}</p>
            </div>
          </div>
        )}

        {activeTab === 'base-stats' && (
          <div className="detail-panel">
            <div className="stats-list">
              {PRIMARY_STATS.map((statKey) => (
                <StatBar
                  key={statKey}
                  label={STAT_LABELS[statKey]}
                  value={pokemon.stats[statKey] ?? 0}
                />
              ))}
              <StatBar label="Total" value={total} />
            </div>

            <div className="detail-section">
              <h2>Type defenses</h2>
              <p>The effectiveness of each type on {formatText(pokemon.name)}.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default PokemonDetail
