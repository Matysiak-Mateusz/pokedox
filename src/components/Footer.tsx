import React from "react";

const Footer = () => {
  return (
    <footer
      className="text-white mt-auto py-6"
      style={{ backgroundColor: "#1c1c1c" }}
    >
      <div className="container mx-auto px-4 text-center">
        <p>
          PokéDox &copy; {new Date().getFullYear()} - Built with Next.js, React
          and Tailwind CSS
        </p>
        <p className="mt-2 text-sm" style={{ color: "#a4a4a4" }}>
          Data from{" "}
          <a
            href="https://pokeapi.co/"
            className="hover:underline text-blue-400"
          >
            PokeAPI
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
