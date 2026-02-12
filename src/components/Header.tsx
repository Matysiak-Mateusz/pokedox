import React from "react";
import Link from "next/link";
import { MdCatchingPokemon } from "react-icons/md";

const Header = () => {
  return (
    <header className="text-white shadow-lg" style={{ backgroundColor: '#921C1C' }}>
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <MdCatchingPokemon className="text-4xl rotate-180" />
          <span className="text-4xl font-bold" style={{ fontFamily: 'var(--font-jersey)' }}>PokéDox</span>
        </Link>
        <nav></nav>
      </div>
    </header>
  );
};

export default Header;
