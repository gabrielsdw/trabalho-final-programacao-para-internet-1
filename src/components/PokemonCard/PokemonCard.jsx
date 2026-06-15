import './PokemonCard.css'
import { formatText, getTypeColor } from '../../utils/pokemon'

function PokemonCard({ pokemon, onSelect }) {
  const primaryColor = getTypeColor(pokemon.types[0])

  return (
    <button
      type="button"
      className="pokemon-card"
      style={{ '--card-accent': primaryColor }}
      onClick={() => onSelect(pokemon.id)}
    >
      <div className="pokemon-card__content">
        <h2>{formatText(pokemon.name)}</h2>
        <div className="pokemon-card__meta">
          {pokemon.types.slice(0, 2).map((type) => (
            <span key={type} className="type-pill">
              {formatText(type)}
            </span>
          ))}
        </div>
        <span className="pokemon-card__number">{pokemon.number}</span>
      </div>

      <div className="pokemon-card__media">
        <img src={pokemon.image} alt={pokemon.name} loading="lazy" />
      </div>
    </button>
  )
}

export default PokemonCard
