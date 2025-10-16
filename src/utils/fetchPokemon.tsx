type PokemonType = {
  name: string;
  image: string;
  types: string[];
};

type PokemonEvolution = {
  name: string;
  baseImg: string;
  baseTypes: string[];
  nextEvolution: PokemonType | null;
};

// Tipe untuk response dasar dari API pokemon list
type PokemonListResponse = {
  results: { name: string; url: string }[];
};

// Tipe untuk data detail Pokémon
type PokemonDetail = {
  name: string;
  sprites: { front_default: string };
  types: { type: { name: string } }[];
  species: { url: string };
};

// Tipe untuk species (berisi link ke evolution chain)
type PokemonSpecies = {
  evolution_chain: { url: string };
};

// Tipe untuk rantai evolusi
type EvolutionChain = {
  chain: {
    species: { name: string };
    evolves_to: { species: { name: string } }[];
  };
};

export async function fetchPokemons(limit: number = 50): Promise<PokemonEvolution[]> {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
    const data: PokemonListResponse = await res.json();

    const detailed = await Promise.all(
      data.results.map(async (p) => {
        const detail: PokemonDetail = await fetch(p.url).then((r) => r.json());
        const species: PokemonSpecies = await fetch(detail.species.url).then((r) =>
          r.json()
        );

        // ambil rantai evolusi
        const evoChain: EvolutionChain = await fetch(
          species.evolution_chain.url
        ).then((r) => r.json());

        // ambil base form & next evolution
        const baseName = evoChain.chain.species.name;
        const nextEvo = evoChain.chain.evolves_to[0]?.species.name || null;

        // ambil gambar untuk base dan evolusi (kalau ada)
        const baseDetail: PokemonDetail = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${baseName}`
        ).then((r) => r.json());

        const nextDetail: PokemonDetail | null = nextEvo
          ? await fetch(`https://pokeapi.co/api/v2/pokemon/${nextEvo}`).then((r) =>
              r.json()
            )
          : null;

        return {
          name: baseName,
          baseImg: baseDetail.sprites.front_default,
          baseTypes: baseDetail.types.map((t) => t.type.name),
          nextEvolution: nextEvo
            ? {
                name: nextEvo,
                image: nextDetail?.sprites.front_default ?? "",
                types:
                  nextDetail?.types.map((t) => t.type.name) ?? [],
              }
            : null,
        };
      })
    );

    // Hapus duplikat base Pokémon (karena API kadang dobel)
    const unique = detailed.filter(
      (v, i, a) => a.findIndex((t) => t.name === v.name) === i
    );

    return unique;
  } catch (error) {
    console.error("Error fetching Pokemons:", error);
    return [];
  }
}

export async function fetchPokemonss(limit = 30): Promise<PokemonType[]> {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}`
    );
    const data: PokemonListResponse = await response.json();

    const detailed = await Promise.all(
      data.results.map(async (item) => {
        const res = await fetch(item.url);
        const detail: PokemonDetail = await res.json();

        return {
          name: detail.name,
          image: detail.sprites.front_default,
          types: detail.types.map((t) => t.type.name),
        };
      })
    );

    return detailed;
  } catch (error) {
    console.error("Error fetching Pokémon list:", error);
    return [];
  }
}
