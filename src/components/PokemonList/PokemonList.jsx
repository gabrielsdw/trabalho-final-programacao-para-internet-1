import './PokemonList.css'
import PokemonCard from '../PokemonCard/PokemonCard'

function PokemonList({ pokemons, onSelect }) {
  return (
    <section className="list-screen" aria-label="Lista dos primeiros 20 pokemons">
      <div className="list-screen__backdrop" />

      <div className="list-screen__title">
        <h1>Pokedex</h1>
      </div>

      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}

export default PokemonList
