import React, { useState, ChangeEvent } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim().toLowerCase());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mb-8">
      <div className="relative flex items-center">
        <input
          type="text"
          placeholder="Search Pokemon by name or ID..."
          value={searchTerm}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:border-transparent shadow-sm"
          style={{ backgroundColor: '#fafaff', border: '1px solid #daddd8', color: '#1c1c1c', '--tw-ring-color': '#921C1C' } as React.CSSProperties}
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={!searchTerm.trim()}
          className={`absolute right-2 ${
            searchTerm.trim() ? 'cursor-pointer hover:opacity-90' : 'cursor-not-allowed'
          } text-white p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors`}
          style={searchTerm.trim() ? { backgroundColor: '#921C1C', '--tw-ring-color': '#921C1C' } as React.CSSProperties : { backgroundColor: '#777777' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
