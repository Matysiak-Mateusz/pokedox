'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchPokemonList, fetchPokemonByName } from '@/services/pokemonService';
import SearchBar from '@/components/SearchBar';
import PokemonCard from '@/components/PokemonCard';
import Pagination from '@/components/Pagination';
import { Pokemon } from '@/types/pokemon';

const ITEMS_PER_PAGE = 12;

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalPages, setTotalPages] = useState(0);

  // Query for Pokemon list or search results
  const {
    data: pokemonListData,
    isLoading: isLoadingList,
    isError: isErrorList,
    refetch: refetchList
  } = useQuery({
    queryKey: ['pokemonList', currentPage, ITEMS_PER_PAGE],
    queryFn: () => fetchPokemonList(ITEMS_PER_PAGE, (currentPage - 1) * ITEMS_PER_PAGE),
    enabled: !searchQuery
  });

  // Search query
  const {
    data: searchResult,
    isLoading: isLoadingSearch,
    isError: isErrorSearch
  } = useQuery({
    queryKey: ['pokemonSearch', searchQuery],
    queryFn: () => fetchPokemonByName(searchQuery),
    enabled: !!searchQuery,
    retry: false
  });

  // Manage Pokemon data collection
  const [pokemonData, setPokemonData] = useState<Pokemon[]>([]);

  // Fetch individual Pokemon data for each result in the list
  const { data: detailedPokemonData, isLoading: isLoadingDetails } = useQuery({
    queryKey: ['detailedPokemon', pokemonListData?.results],
    queryFn: async () => {
      if (!pokemonListData?.results) return [];
      
      // Fetch detailed data for each Pokemon in the list
      const promises = pokemonListData.results.map(pokemon => {
        const id = pokemon.url.split('/').filter(Boolean).pop();
        return fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(res => res.json());
      });
      
      return Promise.all(promises);
    },
    enabled: !!pokemonListData?.results && !searchQuery
  });

  // Update total pages when we get pokemon list data
  useEffect(() => {
    if (pokemonListData && pokemonListData.count) {
      setTotalPages(Math.ceil(pokemonListData.count / ITEMS_PER_PAGE));
    }
  }, [pokemonListData]);

  // Update pokemon data when we get detailed data
  useEffect(() => {
    if (detailedPokemonData && !searchQuery) {
      setPokemonData(detailedPokemonData);
    } else if (searchResult && searchQuery) {
      setPokemonData([searchResult]);
    }
  }, [detailedPokemonData, searchResult, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    refetchList();
  };

  const isLoading = isLoadingList || isLoadingDetails || isLoadingSearch;
  const isError = isErrorList || isErrorSearch;

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl font-bold text-center mb-8">Welcome to PokéDex!</h1>
      
      <SearchBar onSearch={handleSearch} />
      
      {searchQuery && (
        <button 
          onClick={handleClearSearch}
          className="mb-6 flex items-center hover:opacity-80"
          style={{ color: '#921C1C' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to list
        </button>
      )}

      {isLoading && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </div>
      )}

      {isError && (
        <div className="text-center py-10 px-4">
          <h3 className="text-xl font-bold mb-2" style={{ color: '#921C1C' }}>An error occurred</h3>
          <p style={{ color: '#494949' }}>
            {searchQuery 
              ? `Pokemon "${searchQuery}" not found. Please check the name and try again.` 
              : 'An error occurred while loading data. Please try refreshing the page.'}
          </p>
        </div>
      )}

      {!isLoading && !isError && pokemonData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
          {pokemonData.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}

      {!searchQuery && !isLoading && !isError && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
