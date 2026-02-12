import axios from 'axios';
import { Pokemon, PokemonListResponse, PokemonSpecies, EvolutionChain } from '@/types/pokemon';

const API_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonList = async (limit = 20, offset = 0): Promise<PokemonListResponse> => {
  const response = await axios.get(`${API_URL}/pokemon`, {
    params: { limit, offset }
  });
  return response.data;
};

export const fetchPokemonById = async (id: number): Promise<Pokemon> => {
  const response = await axios.get(`${API_URL}/pokemon/${id}`);
  return response.data;
};

export const fetchPokemonByName = async (name: string): Promise<Pokemon> => {
  const response = await axios.get(`${API_URL}/pokemon/${name}`);
  return response.data;
};

export const fetchPokemonSpecies = async (id: number): Promise<PokemonSpecies> => {
  const response = await axios.get(`${API_URL}/pokemon-species/${id}`);
  return response.data;
};

export const fetchEvolutionChain = async (url: string): Promise<EvolutionChain> => {
  const response = await axios.get(url);
  return response.data;
};
