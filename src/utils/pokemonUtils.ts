export const getColorByType = (type: string): string => {
  const typeColors: Record<string, string> = {
    normal: "bg-gray-500",
    fire: "bg-[#921C1C]",
    water: "bg-blue-600",
    electric: "bg-yellow-500",
    grass: "bg-green-600",
    ice: "bg-cyan-500",
    fighting: "bg-red-700",
    poison: "bg-purple-600",
    ground: "bg-amber-600",
    flying: "bg-indigo-400",
    psychic: "bg-pink-600",
    bug: "bg-lime-600",
    rock: "bg-yellow-700",
    ghost: "bg-purple-700",
    dragon: "bg-indigo-600",
    dark: "bg-gray-800",
    steel: "bg-gray-600",
    fairy: "bg-pink-400",
    unknown: "bg-gray-500",
    shadow: "bg-purple-900",
  };

  return typeColors[type.toLowerCase()] || "bg-gray-500";
};

export const formatPokemonId = (id: number): string => {
  return `#${id.toString().padStart(3, "0")}`;
};

export const getPokemonDescription = (
  flavorTexts: { flavor_text: string; language: { name: string } }[],
): string => {
  const englishEntries = flavorTexts.filter(
    (entry) => entry.language.name === "en",
  );
  if (englishEntries.length === 0) return "No description available.";

  // Get a random English description
  const randomEntry =
    englishEntries[Math.floor(Math.random() * englishEntries.length)];

  // Clean up the text (remove special characters and extra spaces)
  return randomEntry.flavor_text.replace(/[\n\f]/g, " ").replace(/\s+/g, " ");
};

export const getGenus = (
  genera: { genus: string; language: { name: string } }[],
): string => {
  const englishGenus = genera.find((g) => g.language.name === "en");
  return englishGenus ? englishGenus.genus : "Unknown Pokemon";
};

export const formatStatName = (statName: string): string => {
  const statNames: Record<string, string> = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Attack",
    "special-defense": "Sp. Defense",
    speed: "Speed",
  };
  return statNames[statName] || statName;
};

export const getStatColor = (statValue: number): string => {
  if (statValue >= 150) return "#4CAF50"; // Green
  if (statValue >= 100) return "#8BC34A"; // Light Green
  if (statValue >= 75) return "#FFC107"; // Amber
  if (statValue >= 50) return "#FF9800"; // Orange
  return "#F44336"; // Red
};

import { EvolutionChainNode } from "../types/pokemon";

export const formatEvolutionInfo = (
  chain: EvolutionChainNode,
  currentPokemonName: string,
): string => {
  const evolutionLines: string[] = [];

  const parseChain = (node: EvolutionChainNode, stage: number = 1) => {
    const pokemonName = node.species.name;

    if (node.evolves_to && node.evolves_to.length > 0) {
      for (const evolution of node.evolves_to) {
        const nextPokemon = evolution.species.name;
        const details = evolution.evolution_details?.[0];

        let condition = "";
        if (details) {
          if (details.min_level) {
            condition = `at level ${details.min_level}`;
          } else if (details.item) {
            condition = `using ${details.item.name.replace("-", " ")}`;
          } else if (details.trigger.name === "trade") {
            condition = "when traded";
          } else {
            condition = "under special conditions";
          }
        }

        if (pokemonName === currentPokemonName) {
          evolutionLines.push(
            `This Pokémon evolves into ${nextPokemon.charAt(0).toUpperCase() + nextPokemon.slice(1)} ${condition}.`,
          );
        } else if (
          nextPokemon === currentPokemonName &&
          details &&
          details.min_level
        ) {
          evolutionLines.push(
            `This Pokémon evolves from ${pokemonName.charAt(0).toUpperCase() + pokemonName.slice(1)} ${condition}.`,
          );
        }

        // Recursively parse the next evolution
        parseChain(evolution, stage + 1);
      }
    }
  };

  parseChain(chain);
  return evolutionLines.join(" ");
};
