import { useEffect, useState } from 'react'
import PokemonDetail from './components/PokemonDetail/PokemonDetail'
import PokemonList from './components/PokemonList/PokemonList'
import { usePokemonDetail } from './hooks/usePokemonDetail'
import { usePokemonList } from './hooks/usePokemonList'
import './App.css'

function getPokemonIdFromHash() {
  const match = window.location.hash.match(/^#\/pokemon\/(\d+)$/)
  return match ? match[1] : ''
}

function setPokemonHash(pokemonId) {
  window.location.hash = pokemonId ? `/pokemon/${pokemonId}` : '/'
}

function App() {
  const [selectedPokemonId, setSelectedPokemonId] = useState(() => getPokemonIdFromHash())
  const { pokemons, loading, error } = usePokemonList(20)
  const detailState = usePokemonDetail(selectedPokemonId)

  useEffect(() => {
    if (!window.location.hash) {
      setPokemonHash('')
    }

    function syncRoute() {
      setSelectedPokemonId(getPokemonIdFromHash())
    }

    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  function handleSelectPokemon(pokemonId) {
    setPokemonHash(pokemonId)
  }

  function handleBack() {
    setPokemonHash('')
  }

  const isDetailView = Boolean(selectedPokemonId)

  return (
    <main className="app-shell">
      <div className="phone-stage">
        {!isDetailView && (
          <>
            {loading && <p className="status-message">Carregando Pokedex...</p>}
            {error && !loading && <p className="status-message error">{error}</p>}
            {!loading && !error && (
              <PokemonList pokemons={pokemons} onSelect={handleSelectPokemon} />
            )}
          </>
        )}

        {isDetailView && (
          <>
            {detailState.loading && (
              <p className="status-message">Carregando detalhes do pokemon...</p>
            )}
            {detailState.error && !detailState.loading && (
              <p className="status-message error">{detailState.error}</p>
            )}
            {detailState.pokemon && !detailState.loading && !detailState.error && (
              <PokemonDetail pokemon={detailState.pokemon} onBack={handleBack} />
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default App
