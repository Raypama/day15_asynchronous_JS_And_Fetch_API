"use client";

import { useState, useEffect } from "react";
import { fetchPokemons, fetchPokemonss } from "../utils/fetchPokemon";

export default function Home() {
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [pokemonList, setPokemonList] = useState<any[]>([]);
  const [typeFilter, setTypeFilter] = useState("");
  const [evolved, setEvolved] = useState<{ [key: string]: boolean }>({});

  // ambil semua pokemon untuk filter list
  useEffect(() => {
    const loadPokemonList = async () => {
      const data = await fetchPokemonss(60);
      setPokemonList(data);
    };
    loadPokemonList();
  }, []);

  // ambil pokemon untuk evolusi
  useEffect(() => {
    const loadEvolutionPokemons = async () => {
      const data = await fetchPokemons(30);
      setPokemons(data);
    };
    loadEvolutionPokemons();
  }, []);

  const filtered =
    typeFilter === ""
      ? pokemonList
      : pokemonList.filter((p) => p.types.includes(typeFilter));

  const toggleEvolve = (name: string) => {
    setEvolved((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <>
      <nav className="bg-blue-950 h-20 flex flex-col items-center justify-center">
        <h1 className="text-yellow-500 font-extrabold text-3xl">
          PokeMon.Days
        </h1>
      </nav>

      <main className="min-h-screen w-full flex flex-col items-center py-4">
        <h2 className="text-xl font-bold mb-6">
          Welcome To Pokémon Evolution World
        </h2>

        {/* Filter */}
        <section>
          <select
            className="border border-gray-400 rounded-md px-3 py-1 mt-2"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="">-- Filter by Element --</option>
            <option value="fire">🔥 Fire</option>
            <option value="water">💧 Water</option>
            <option value="grass">🌿 Grass</option>
            <option value="electric">⚡ Electric</option>
            <option value="fairy">🧚‍♀️ Fairy</option>
            <option value="poison">☠️ Poison</option>
            <option value="flying">🕊️ Flying</option>
            <option value="normal">⭐ Normal</option>
            <option value="ground">🌋 Ground</option>
          </select>
        </section>

        {/* Pokémon List */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 py-6">
          {filtered.map((p) => (
            <div
              key={p.name}
              className="bg-gray-100 p-4 rounded-lg text-center shadow-md hover:scale-105 transition"
            >
              <img
                src={p.image}
                alt={p.name}
                className="mx-auto w-24 h-24 object-contain"
              />
              <h3 className="font-bold capitalize mt-2">{p.name}</h3>
              <p className="text-sm text-gray-600">{p.types.join(", ")}</p>
            </div>
          ))}
        </div>

        {/* Evolution Section */}
        <section>
          <h2 className="text-lg font-bold mt-8 mb-3">Check Evolution</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {pokemons.map((p) => {
              const isEvolved = evolved[p.name];
              const current =
                isEvolved && p.nextEvolution ? p.nextEvolution : p;

              return (
                <div
                  key={p.name}
                  className="bg-yellow-100 p-3 rounded-lg text-center shadow"
                >
                  <img
                    src={current.image || p.baseImg}
                    alt={current.name || p.name}
                    className="mx-auto w-24 h-24"
                  />
                  <h3 className="font-bold capitalize">
                    {current.name || p.name}
                  </h3>
                  <p className="text-sm mb-2">
                    {(current.types || p.baseTypes).join(", ")}
                  </p>
                  {p.nextEvolution && (
                    <button
                      onClick={() => toggleEvolve(p.name)}
                      className="bg-blue-500 text-white px-2 py-1 rounded text-sm"
                    >
                      {isEvolved ? "⬅️ Devolve" : "🔁 Evolve"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 flex items-center w-full h-20 justify-center gap-4 text-white">
        <p className="text-sm">© 2025 Pokémon.Days | Built with ❤️ by Ray</p>
      </footer>
    </>
  );
}
