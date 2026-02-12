import { Pokemon } from '@/types/pokemon';
import { getColorByType, formatPokemonId } from '@/utils/pokemonUtils';
import Link from 'next/link';
import Image from 'next/image';

interface PokemonCardProps {
  pokemon: Pokemon;
}

const PokemonCard = ({ pokemon }: PokemonCardProps) => {
  const imageUrl = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;

  return (
    <Link href={`/pokemon/${pokemon.name}`} className="block cursor-pointer">
      <div className="rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden" style={{ backgroundColor: '#fafaff' }}>
        <div className="relative w-full h-48" style={{ backgroundColor: '#fafaff' }}>
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={pokemon.name}
              fill
              className="object-contain p-2"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </div>
        <div className="p-4">
          <div className="font-semibold text-xs mb-1" style={{ color: '#777777' }}>
            {formatPokemonId(pokemon.id)}
          </div>
          <h3 className="font-bold text-lg capitalize mb-2" style={{ color: '#1c1c1c' }}>{pokemon.name}</h3>
          <div className="flex gap-2">
            {pokemon.types.map((typeInfo) => (
              <span
                key={typeInfo.type.name}
                className={`${getColorByType(
                  typeInfo.type.name
                )} text-white text-xs font-semibold px-2 py-1 rounded-full capitalize`}
              >
                {typeInfo.type.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PokemonCard;
