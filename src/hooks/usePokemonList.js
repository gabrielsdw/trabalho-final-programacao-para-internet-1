import { useEffect, useState } from 'react'
import { normalizePokemon } from '../utils/pokemon'

export function usePokemonList(limit = 20) {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadPokemons() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`,
        )

        if (!response.ok) {
          throw new Error('Nao foi possivel carregar a lista da Pokédex.')
        }

        const data = await response.json()
        const detailedPokemons = await Promise.all(
          data.results.map(async ({ url }) => {
            const pokemonResponse = await fetch(url)

            if (!pokemonResponse.ok) {
              throw new Error('Nao foi possivel carregar os pokemons.')
            }

            return normalizePokemon(await pokemonResponse.json())
          }),
        )

        setPokemons(detailedPokemons)
      } catch (fetchError) {
        setError(fetchError.message)
      } finally {
        setLoading(false)
      }
    }

    loadPokemons()
  }, [limit])

  return { pokemons, loading, error }
}
