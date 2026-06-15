export const TYPE_COLORS = {
  normal: '#9fa39d',
  fire: '#f07f2f',
  water: '#4592ff',
  electric: '#f6c747',
  grass: '#4fbe6b',
  ice: '#7ed4de',
  fighting: '#cf4066',
  poison: '#a95dcf',
  ground: '#c59b4a',
  flying: '#8ca6ff',
  psychic: '#fb6f92',
  bug: '#8cb230',
  rock: '#b89f5b',
  ghost: '#6f6fd6',
  dragon: '#0a6dc4',
  dark: '#5c5365',
  steel: '#5a8ea1',
  fairy: '#ec8fe6',
}

export const STAT_LABELS = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

export const PRIMARY_STATS = [
  'hp',
  'attack',
  'defense',
  'special-attack',
  'special-defense',
  'speed',
]

export function formatPokemonNumber(id) {
  return `#${String(id).padStart(3, '0')}`
}

export function formatText(value) {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function getTypeColor(type) {
  return TYPE_COLORS[type] ?? '#6c7a89'
}

export function getSprite(pokemon) {
  return (
    pokemon.sprites.other['official-artwork'].front_default ??
    pokemon.sprites.front_default
  )
}

export function normalizePokemon(pokemon) {
  return {
    id: pokemon.id,
    name: pokemon.name,
    number: formatPokemonNumber(pokemon.id),
    image: getSprite(pokemon),
    types: pokemon.types.map(({ type }) => type.name),
    species: formatText(pokemon.species.name),
    height: pokemon.height / 10,
    weight: pokemon.weight / 10,
    abilities: pokemon.abilities.map(({ ability }) => formatText(ability.name)),
    stats: pokemon.stats.reduce((accumulator, stat) => {
      accumulator[stat.stat.name] = stat.base_stat
      return accumulator
    }, {}),
  }
}
