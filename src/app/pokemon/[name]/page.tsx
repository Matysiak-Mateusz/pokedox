'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { fetchPokemonByName, fetchPokemonSpecies, fetchEvolutionChain } from '@/services/pokemonService';
import { getColorByType, formatPokemonId, getPokemonDescription, getGenus, formatStatName, getStatColor, formatEvolutionInfo } from '@/utils/pokemonUtils';
import Image from 'next/image';
import Link from 'next/link';

export default function PokemonDetail() {
  const { name } = useParams();
  const pokemonName = Array.isArray(name) ? name[0] : name as string;

  // Fetch basic Pokemon data
  const {
    data: pokemon,
    isLoading: isLoadingPokemon,
    isError: isErrorPokemon,
  } = useQuery({
    queryKey: ['pokemon', pokemonName],
    queryFn: () => fetchPokemonByName(pokemonName),
    enabled: !!pokemonName,
  });

  // Fetch species data for description
  const {
    data: species,
    isLoading: isLoadingSpecies,
    isError: isErrorSpecies,
  } = useQuery({
    queryKey: ['pokemonSpecies', pokemon?.id],
    queryFn: () => fetchPokemonSpecies(pokemon?.id || 0),
    enabled: !!pokemon?.id,
  });

  // Fetch evolution chain
  const {
    data: evolutionChain,
    isLoading: isLoadingEvolution,
  } = useQuery({
    queryKey: ['evolutionChain', species?.evolution_chain.url],
    queryFn: () => fetchEvolutionChain(species?.evolution_chain.url || ''),
    enabled: !!species?.evolution_chain.url,
  });

  const isLoading = isLoadingPokemon || isLoadingSpecies || isLoadingEvolution;
  const isError = isErrorPokemon || isErrorSpecies;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (isError || !pokemon) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#921C1C' }}>An error occurred</h2>
        <p className="mb-6" style={{ color: '#494949' }}>Failed to load Pokemon data.</p>
        <Link
          href="/"
          className="text-white font-bold py-2 px-6 rounded-full hover:opacity-90"
          style={{ backgroundColor: '#921C1C' }}
        >
          Back to home
        </Link>
      </div>
    );
  }

  const imageUrl = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
  const description = species ? getPokemonDescription(species.flavor_text_entries) : 'Loading description...';
  const genus = species ? getGenus(species.genera) : '';
  const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
  const evolutionInfo = evolutionChain && pokemon ? formatEvolutionInfo(evolutionChain.chain, pokemon.name) : '';

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back button */}
      <Link href="/" className="inline-flex items-center mb-6 hover:opacity-80" style={{ color: '#921C1C' }}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Back to list
      </Link>

      <div className="rounded-lg shadow-lg overflow-hidden" style={{ backgroundColor: '#fafaff' }}>
        {/* Header Section with Image */}
        <div className="p-6 md:p-10 flex flex-col md:flex-row items-center gap-8" style={{ backgroundColor: '#fafaff' }}>
          {/* Pokemon image */}
          <div className="flex flex-col items-center">
            <div className="w-64 h-64 relative">
              {imageUrl && (
                <Image
                  src={imageUrl}
                  alt={pokemon.name}
                  fill
                  className="object-contain"
                  sizes="256px"
                />
              )}
            </div>
          </div>

          {/* Pokemon Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="font-semibold mb-1" style={{ color: '#777777' }}>
              {formatPokemonId(pokemon.id)}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold capitalize mb-2" style={{ color: '#1c1c1c' }}>
              {pokemon.name}
            </h1>
            <p className="text-lg mb-4" style={{ color: '#494949' }}>{genus}</p>

            {/* Types */}
            <div className="flex gap-2 justify-center md:justify-start mb-6">
              {pokemon.types.map((typeInfo) => (
                <span
                  key={typeInfo.type.name}
                  className={`${getColorByType(
                    typeInfo.type.name
                  )} text-white px-4 py-2 rounded-full text-sm font-semibold capitalize`}
                >
                  {typeInfo.type.name}
                </span>
              ))}
            </div>

            {/* Special Badges */}
            {species && (
              <div className="flex gap-2 justify-center md:justify-start mb-6">
                {species.is_legendary && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ backgroundColor: '#FFD700' }}>
                    ⭐ Legendary
                  </span>
                )}
                {species.is_mythical && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ backgroundColor: '#9C27B0' }}>
                    ✨ Mythical
                  </span>
                )}
              </div>
            )}

            {/* Physical attributes */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                <p className="text-xs font-semibold" style={{ color: '#494949' }}>Height</p>
                <p className="font-bold text-lg" style={{ color: '#1c1c1c' }}>{pokemon.height / 10} m</p>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                <p className="text-xs font-semibold" style={{ color: '#494949' }}>Weight</p>
                <p className="font-bold text-lg" style={{ color: '#1c1c1c' }}>{pokemon.weight / 10} kg</p>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                <p className="text-xs font-semibold" style={{ color: '#494949' }}>Base XP</p>
                <p className="font-bold text-lg" style={{ color: '#1c1c1c' }}>{pokemon.base_experience}</p>
              </div>
              {species && (
                <div className="p-3 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                  <p className="text-xs font-semibold" style={{ color: '#494949' }}>Capture Rate</p>
                  <p className="font-bold text-lg" style={{ color: '#1c1c1c' }}>{species.capture_rate}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 space-y-8">
          {/* Description */}
          <div>
            <h2 className="text-2xl font-bold mb-3" style={{ color: '#1c1c1c' }}>Description</h2>
            <p className="text-lg leading-relaxed" style={{ color: '#494949' }}>{description}</p>
            {evolutionInfo && (
              <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: '#e2e2e2' }}>
                <h3 className="font-bold mb-2" style={{ color: '#921C1C' }}>Evolution</h3>
                <p className="text-base" style={{ color: '#1c1c1c' }}>{evolutionInfo}</p>
              </div>
            )}
          </div>

          {/* Base Stats */}
          <div>
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#1c1c1c' }}>Base Stats</h2>
            <div className="space-y-3">
              {pokemon.stats.map((statInfo) => (
                <div key={statInfo.stat.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold" style={{ color: '#1c1c1c' }}>
                      {formatStatName(statInfo.stat.name)}
                    </span>
                    <span className="font-bold" style={{ color: '#1c1c1c' }}>
                      {statInfo.base_stat}
                    </span>
                  </div>
                  <div className="w-full rounded-full h-3" style={{ backgroundColor: '#daddd8' }}>
                    <div
                      className="h-3 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min((statInfo.base_stat / 255) * 100, 100)}%`,
                        backgroundColor: getStatColor(statInfo.base_stat)
                      }}
                    ></div>
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t-2" style={{ borderColor: '#daddd8' }}>
                <div className="flex justify-between">
                  <span className="font-bold text-lg" style={{ color: '#1c1c1c' }}>Total</span>
                  <span className="font-bold text-lg" style={{ color: '#921C1C' }}>{totalStats}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Abilities */}
          <div>
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#1c1c1c' }}>Abilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pokemon.abilities.map((abilityInfo) => (
                <div
                  key={abilityInfo.ability.name}
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: '#e2e2e2' }}
                >
                  <span className="capitalize font-semibold text-lg" style={{ color: '#1c1c1c' }}>
                    {abilityInfo.ability.name.replace('-', ' ')}
                  </span>
                  {abilityInfo.is_hidden && (
                    <span className="ml-2 text-xs px-2 py-1 rounded font-semibold" style={{ backgroundColor: '#921C1C', color: '#fff' }}>
                      Hidden
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Breeding Info */}
          {species && (
            <div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: '#1c1c1c' }}>Breeding</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#494949' }}>Egg Groups</p>
                  <p className="font-semibold capitalize" style={{ color: '#1c1c1c' }}>
                    {species.egg_groups.map(g => g.name).join(', ')}
                  </p>
                </div>
                <div className="p-4 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#494949' }}>Hatch Steps</p>
                  <p className="font-semibold" style={{ color: '#1c1c1c' }}>
                    {(species.hatch_counter * 255).toLocaleString()}
                  </p>
                </div>
                <div className="p-4 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#494949' }}>Gender Ratio</p>
                  <p className="font-semibold" style={{ color: '#1c1c1c' }}>
                    {species.gender_rate === -1 ? 'Genderless' : `♀ ${(species.gender_rate / 8 * 100).toFixed(0)}% / ♂ ${((8 - species.gender_rate) / 8 * 100).toFixed(0)}%`}
                  </p>
                </div>
                <div className="p-4 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#494949' }}>Growth Rate</p>
                  <p className="font-semibold capitalize" style={{ color: '#1c1c1c' }}>
                    {species.growth_rate.name.replace('-', ' ')}
                  </p>
                </div>
                <div className="p-4 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#494949' }}>Base Happiness</p>
                  <p className="font-semibold" style={{ color: '#1c1c1c' }}>
                    {species.base_happiness}
                  </p>
                </div>
                {species.habitat && (
                  <div className="p-4 rounded-lg" style={{ backgroundColor: '#daddd8' }}>
                    <p className="text-sm font-semibold mb-1" style={{ color: '#494949' }}>Habitat</p>
                    <p className="font-semibold capitalize" style={{ color: '#1c1c1c' }}>
                      {species.habitat.name}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Moves (showing first 20) */}
          <div>
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#1c1c1c' }}>
              Moves <span className="text-sm font-normal" style={{ color: '#494949' }}>({pokemon.moves.length} total)</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {pokemon.moves.slice(0, 20).map((moveInfo) => (
                <div
                  key={moveInfo.move.name}
                  className="p-2 rounded text-center text-sm font-medium capitalize"
                  style={{ backgroundColor: '#e2e2e2', color: '#1c1c1c' }}
                >
                  {moveInfo.move.name.replace('-', ' ')}
                </div>
              ))}
            </div>
            {pokemon.moves.length > 20 && (
              <p className="mt-3 text-sm text-center" style={{ color: '#494949' }}>
                And {pokemon.moves.length - 20} more moves...
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
