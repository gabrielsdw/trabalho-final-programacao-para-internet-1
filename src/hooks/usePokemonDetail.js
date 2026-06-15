import { useEffect, useState } from 'react'
import { normalizePokemon } from '../utils/pokemon'

export function usePokemonDetail(pokemonId) {
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!pokemonId) {
      return
    }

    async function loadPokemon() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)

        if (!response.ok) {
          throw new Error('Nao foi possivel carregar os detalhes do pokemon.')
        }

        const pokemonData = await response.json()
        const speciesResponse = await fetch(pokemonData.species.url)

        if (!speciesResponse.ok) {
          throw new Error('Nao foi possivel carregar os dados da especie.')
        }

        const speciesData = await speciesResponse.json()
        const normalizedPokemon = normalizePokemon(pokemonData)

        setPokemon({
          ...normalizedPokemon,
          genus:
            speciesData.genera.find((item) => item.language.name === 'en')?.genus ??
            normalizedPokemon.species,
        })
      } catch (fetchError) {
        setError(fetchError.message)
      } finally {
        setLoading(false)
      }
    }

    loadPokemon()
  }, [pokemonId])

  if (!pokemonId) {
    return { pokemon: null, loading: false, error: '' }
  }

  return { pokemon, loading, error }
}
